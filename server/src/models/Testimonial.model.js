import mongoose from 'mongoose';

const { Schema } = mongoose;

const testimonialSchema = new Schema(
  {
    studentName:  { type: String, required: true, trim: true },
    courseName:   { type: String, required: true, trim: true },
    courseId:     { type: Schema.Types.ObjectId, ref: 'Course' },
    rating:       { type: Number, min: 1, max: 5, required: true },
    comment:      { type: String, required: true, maxlength: 500, trim: true },
    photo:        { url: String, publicId: String },
    isActive:     { type: Boolean, default: false },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

testimonialSchema.index({ isActive: 1, displayOrder: 1 });

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
