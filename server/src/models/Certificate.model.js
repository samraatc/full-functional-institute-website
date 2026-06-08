import mongoose from 'mongoose';

const { Schema } = mongoose;

const certificateSchema = new Schema(
  {
    certNo:       { type: String, required: true, unique: true, trim: true },
    studentName:  { type: String, required: true, trim: true },
    courseId:     { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    admissionId:  { type: Schema.Types.ObjectId, ref: 'Admission' },
    courseName:   { type: String, required: true, trim: true },
    issueDate:    { type: Date, required: true, default: Date.now },
    expiryDate:   { type: Date },
    grade:        { type: String, trim: true },
    qrCodeUrl:    { type: String },
    pdfUrl:       { type: String },
    isValid:      { type: Boolean, default: true },
    revokedAt:    { type: Date },
    revokedBy:    { type: Schema.Types.ObjectId, ref: 'User' },
    revokeReason: { type: String, trim: true },
    issuedBy:     { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

certificateSchema.index({ certNo: 1 }, { unique: true });
certificateSchema.index({ isValid: 1 });
certificateSchema.index({ studentName: 'text' });

export const Certificate = mongoose.model('Certificate', certificateSchema);
