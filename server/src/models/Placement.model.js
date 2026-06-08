import mongoose from 'mongoose';

const { Schema } = mongoose;

const placementSchema = new Schema(
  {
    studentName:  { type: String, required: true, trim: true },
    company:      { type: String, required: true, trim: true },
    designation:  { type: String, required: true, trim: true },
    batch:        { type: Number, required: true },
    course:       { type: String, trim: true },
    courseId:     { type: Schema.Types.ObjectId, ref: 'Course' },
    photo:        { url: String, publicId: String },
    location:     { type: String, trim: true },
    package:      { type: String, trim: true },
    isPublished:  { type: Boolean, default: true },
  },
  { timestamps: true }
);

placementSchema.index({ isPublished: 1, batch: -1 });
placementSchema.index({ studentName: 'text', company: 'text' });

export const Placement = mongoose.model('Placement', placementSchema);
