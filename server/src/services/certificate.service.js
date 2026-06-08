import mongoose from 'mongoose';
import QRCode from 'qrcode';
import PDFDocument from 'pdfkit';
import { Certificate } from '../models/Certificate.model.js';
import { Admission } from '../models/Admission.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPagination } from '../utils/apiResponse.js';
import { uploadBuffer } from './upload.service.js';
import { logger } from '../utils/logger.js';

const generateCertPDF = (certData) =>
  new Promise((resolve) => {
    const doc = new PDFDocument({ size: 'A4', layout: 'landscape', margin: 50 });
    const chunks = [];
    doc.on('data', (c) => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));

    doc.fontSize(32).font('Helvetica-Bold').fillColor('#1E3A5F')
       .text('DCC INFOTECH', { align: 'center' });
    doc.fontSize(14).font('Helvetica').fillColor('#2E86AB')
       .text('CERTIFICATE OF COMPLETION', { align: 'center' });
    doc.moveDown(0.5);
    doc.moveTo(50, doc.y).lineTo(790, doc.y).strokeColor('#1E3A5F').lineWidth(2).stroke();
    doc.moveDown(1);

    doc.fontSize(16).font('Helvetica').fillColor('#333')
       .text('This is to certify that', { align: 'center' });
    doc.moveDown(0.4);
    doc.fontSize(28).font('Helvetica-Bold').fillColor('#1E3A5F')
       .text(certData.studentName, { align: 'center' });
    doc.moveDown(0.4);
    doc.fontSize(16).font('Helvetica').fillColor('#333')
       .text('has successfully completed the course', { align: 'center' });
    doc.moveDown(0.4);
    doc.fontSize(22).font('Helvetica-Bold').fillColor('#2E86AB')
       .text(certData.courseName, { align: 'center' });
    doc.moveDown(1);

    doc.fontSize(11).font('Helvetica').fillColor('#555')
       .text(`Certificate No: ${certData.certNo}   |   Issue Date: ${new Date(certData.issueDate).toLocaleDateString('en-IN')}`, { align: 'center' });
    doc.moveDown(0.5);
    doc.fontSize(10).fillColor('#888')
       .text('Verify at: www.dccinfotech.com/certificate/verify', { align: 'center' });

    doc.end();
  });

export const CertificateService = {
  async verifyByCertNo(certNo) {
    const cert = await Certificate.findOne({ certNo }).lean();
    if (!cert) throw new AppError('Certificate not found', 404);
    return cert;
  },

  async issue({ admissionId, grade, issueDate }, issuedBy) {
    if (!mongoose.isValidObjectId(admissionId)) {
      throw new AppError('Invalid admission ID. Please select a valid admission.', 400);
    }
    const admission = await Admission.findById(admissionId).populate('courseId', 'title').lean();
    if (!admission) throw new AppError('Admission not found', 404);
    if (admission.status !== 'completed' && admission.status !== 'enrolled') {
      throw new AppError('Admission must be enrolled or completed to issue certificate', 400);
    }

    const year  = new Date().getFullYear();
    const count = await Certificate.countDocuments({ createdAt: { $gte: new Date(`${year}-01-01`) } });
    const certNo = `DCC-CERT-${year}-${String(count + 1).padStart(4, '0')}`;

    const certData = {
      certNo,
      studentName: admission.studentName,
      courseName:  admission.courseId.title,
      issueDate:   issueDate || new Date(),
      grade,
    };

    const verifyUrl = `${process.env.CLIENT_URL}/certificate/verify?cert=${certNo}`;
    const qrBuffer  = await QRCode.toBuffer(verifyUrl, {
      type: 'png', width: 200, margin: 2,
      color: { dark: '#1E3A5F', light: '#FFFFFF' },
    });
    const qrResult = await uploadBuffer(qrBuffer, {
      folder:    'dccinfotech/certificates/qr',
      public_id: `qr-${certNo}`,
      format:    'png',
    });

    const pdfBuffer = await generateCertPDF(certData);
    const pdfResult = await uploadBuffer(pdfBuffer, {
      folder:        'dccinfotech/certificates/pdf',
      public_id:     `cert-${certNo}`,
      resource_type: 'raw',
      format:        'pdf',
    });

    const cert = await Certificate.create({
      certNo,
      studentName:  admission.studentName,
      courseId:     admission.courseId._id,
      admissionId,
      courseName:   admission.courseId.title,
      issueDate:    certData.issueDate,
      grade,
      qrCodeUrl:    qrResult.secure_url,
      pdfUrl:       pdfResult.secure_url,
      issuedBy,
    });

    logger.info('Certificate issued', { certNo, studentName: cert.studentName });
    return cert;
  },

  async getAll({ page = 1, limit = 20, search }) {
    const filter = {};
    if (search) filter.$text = { $search: search };
    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Certificate.find(filter).sort({ createdAt: -1 }).limit(Number(limit)).skip(skip).lean(),
      Certificate.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async revoke(id, { revokeReason }, revokedBy) {
    const cert = await Certificate.findByIdAndUpdate(
      id,
      { isValid: false, revokedAt: new Date(), revokedBy, revokeReason },
      { new: true }
    );
    if (!cert) throw new AppError('Certificate not found', 404);
    logger.info('Certificate revoked', { certNo: cert.certNo, revokedBy });
    return cert;
  },
};
