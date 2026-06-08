import nodemailer from 'nodemailer';
import { logger } from '../utils/logger.js';

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST,
  port:   parseInt(process.env.SMTP_PORT || '587'),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  if (process.env.NODE_ENV === 'test') return; // Skip in tests
  try {
    await transporter.sendMail({
      from: `"DCC Infotech" <${process.env.ADMIN_EMAIL}>`,
      to,
      subject,
      html,
    });
    logger.info('Email sent', { to, subject });
  } catch (err) {
    logger.error('Email failed', { to, subject, err: err.message });
  }
};

export const sendAdmissionConfirmation = (student, regNo, courseName) =>
  sendEmail({
    to:      student.email,
    subject: `Admission Received — ${regNo} | DCC Infotech`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#1E3A5F">DCC Infotech</h2>
        <p>Dear <strong>${student.studentName}</strong>,</p>
        <p>Your admission application has been received successfully.</p>
        <table style="border-collapse:collapse;width:100%;margin:16px 0">
          <tr><td style="padding:8px;border:1px solid #eee"><strong>Registration No.</strong></td>
              <td style="padding:8px;border:1px solid #eee">${regNo}</td></tr>
          <tr><td style="padding:8px;border:1px solid #eee"><strong>Course</strong></td>
              <td style="padding:8px;border:1px solid #eee">${courseName}</td></tr>
        </table>
        <p>Our team will contact you within 2 working days.</p>
        <p><a href="${process.env.CLIENT_URL}/admission/verify?regNo=${regNo}"
             style="background:#1E3A5F;color:#fff;padding:10px 20px;text-decoration:none;border-radius:8px">
          Verify Your Admission
        </a></p>
        <p style="color:#888;font-size:12px;margin-top:24px">— DCC Infotech, Jehanabad, Bihar</p>
      </div>
    `,
  });

export const sendEnquiryNotification = (contact) =>
  sendEmail({
    to:      process.env.ADMIN_EMAIL,
    subject: `New Enquiry: ${contact.subject || 'General'} — ${contact.name}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px">
        <h3 style="color:#1E3A5F">New Enquiry Received</h3>
        <table style="border-collapse:collapse;width:100%">
          <tr><td style="padding:8px;border:1px solid #eee"><strong>Name</strong></td>
              <td style="padding:8px;border:1px solid #eee">${contact.name}</td></tr>
          <tr><td style="padding:8px;border:1px solid #eee"><strong>Email</strong></td>
              <td style="padding:8px;border:1px solid #eee">${contact.email}</td></tr>
          <tr><td style="padding:8px;border:1px solid #eee"><strong>Phone</strong></td>
              <td style="padding:8px;border:1px solid #eee">${contact.phone || '—'}</td></tr>
          <tr><td style="padding:8px;border:1px solid #eee"><strong>Message</strong></td>
              <td style="padding:8px;border:1px solid #eee">${contact.message}</td></tr>
        </table>
      </div>
    `,
  });

export const sendFranchiseNotification = (franchise) =>
  sendEmail({
    to:      process.env.ADMIN_EMAIL,
    subject: `New Franchise Application — ${franchise.orgName}, ${franchise.district}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px">
        <h3 style="color:#1E3A5F">New Franchise Application</h3>
        <p><strong>Owner:</strong> ${franchise.ownerName}</p>
        <p><strong>Organisation:</strong> ${franchise.orgName}</p>
        <p><strong>District:</strong> ${franchise.district}, ${franchise.state}</p>
        <p><strong>Phone:</strong> ${franchise.phone}</p>
        <p><strong>Email:</strong> ${franchise.email}</p>
      </div>
    `,
  });
