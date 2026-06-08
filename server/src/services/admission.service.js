import { Admission } from '../models/Admission.model.js';
import { Course } from '../models/Course.model.js';
import { AppError } from '../utils/AppError.js';
import { buildPagination } from '../utils/apiResponse.js';
import { uploadBuffer } from './upload.service.js';
import { sendAdmissionConfirmation } from './email.service.js';
import { logger } from '../utils/logger.js';

export const AdmissionService = {
  async submit(data, files = {}) {
    const course = await Course.findById(data.courseId).lean();
    if (!course) throw new AppError('Course not found', 404);

    const documents = {};

    if (files.photo) {
      const result = await uploadBuffer(files.photo.buffer, {
        folder: 'dccinfotech/admissions/photos',
        transformation: [{ width: 400, height: 500, crop: 'fill', quality: 'auto' }],
      });
      documents.photo = { url: result.secure_url, publicId: result.public_id };
    }

    if (files.idProof) {
      const result = await uploadBuffer(files.idProof.buffer, {
        folder: 'dccinfotech/admissions/id-proofs',
      });
      documents.idProof = { url: result.secure_url, publicId: result.public_id };
    }

    const admission = await Admission.create({ ...data, documents });

    sendAdmissionConfirmation(admission, admission.regNo, course.title).catch(() => {});
    logger.info('Admission submitted', { regNo: admission.regNo, courseId: data.courseId });

    return admission;
  },

  async verifyByRegNo(regNo) {
    const admission = await Admission.findOne({ regNo })
      .populate('courseId', 'title')
      .lean();
    if (!admission) throw new AppError('No admission found with this registration number', 404);
    return {
      regNo:         admission.regNo,
      studentName:   admission.studentName,
      course:        admission.courseId?.title || 'N/A',
      admissionYear: admission.admissionYear,
      status:        admission.status,
    };
  },

  async getAll({ page = 1, limit = 20, status, courseId, search }) {
    const filter = {};
    if (status)   filter.status   = status;
    if (courseId) filter.courseId = courseId;
    if (search)   filter.$or = [
      { studentName: { $regex: search, $options: 'i' } },
      { regNo:       { $regex: search, $options: 'i' } },
      { email:       { $regex: search, $options: 'i' } },
    ];

    const skip = (Number(page) - 1) * Number(limit);
    const [data, total] = await Promise.all([
      Admission.find(filter).populate('courseId', 'title code').sort({ createdAt: -1 }).limit(Number(limit)).skip(skip).lean(),
      Admission.countDocuments(filter),
    ]);
    return { data, pagination: buildPagination(page, limit, total) };
  },

  async updateStatus(id, { status, remarks }) {
    const admission = await Admission.findByIdAndUpdate(
      id,
      { status, ...(remarks && { remarks }) },
      { new: true }
    );
    if (!admission) throw new AppError('Admission not found', 404);
    return admission;
  },
};
