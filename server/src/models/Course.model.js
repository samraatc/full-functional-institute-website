import mongoose from 'mongoose';

const { Schema } = mongoose;

const feeStructureSchema = new Schema(
  {
    lumpsum:     { type: Number, required: true },
    instalment:  { type: String },
    description: { type: String },
  },
  { _id: false }
);

const courseSchema = new Schema(
  {
    title:          { type: String, required: true, trim: true, maxlength: 200 },
    slug:           { type: String, required: true, unique: true, lowercase: true, trim: true },
    code:           { type: String, required: true, uppercase: true, trim: true, maxlength: 20 },
    category:       { type: String, enum: ['computer', 'university', 'vocational'], required: true },
    subCategory:    { type: String, trim: true },
    duration:       { type: String, required: true, trim: true },
    durationMonths: { type: Number, required: true },
    fees:           { type: feeStructureSchema, required: true },
    modules:        [{ type: String, trim: true }],
    eligibility:    { type: String, trim: true },
    description:    { type: String, trim: true },
    thumbnail:      { type: String },
    isFeatured:     { type: Boolean, default: false },
    isActive:       { type: Boolean, default: true },
    displayOrder:   { type: Number, default: 0 },
    seoMeta: {
      title:       { type: String, trim: true },
      description: { type: String, trim: true },
      ogImage:     { type: String },
    },
  },
  { timestamps: true }
);

courseSchema.index({ slug: 1 }, { unique: true });
courseSchema.index({ category: 1, isActive: 1 });
courseSchema.index({ isFeatured: 1, isActive: 1 });
courseSchema.index({ title: 'text', modules: 'text' });

export const Course = mongoose.model('Course', courseSchema);
