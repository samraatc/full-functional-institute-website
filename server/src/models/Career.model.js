import mongoose from 'mongoose';

const { Schema } = mongoose;

const applicationSchema = new Schema(
  {
    name:      { type: String, trim: true },
    email:     { type: String, lowercase: true, trim: true },
    phone:     { type: String, trim: true },
    message:   { type: String, trim: true },
    resumeUrl: { type: String },
    appliedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const careerSchema = new Schema(
  {
    title:        { type: String, required: true, trim: true },
    description:  { type: String, required: true, trim: true },
    type:         { type: String, enum: ['full-time', 'part-time', 'contract', 'intern'], required: true },
    location:     { type: String, default: 'Jehanabad, Bihar', trim: true },
    experience:   { type: String, trim: true },
    salary:       { type: String, trim: true },
    isActive:     { type: Boolean, default: true },
    postedAt:     { type: Date, default: Date.now },
    closingDate:  { type: Date },
    applications: [applicationSchema],
  },
  { timestamps: true }
);

careerSchema.index({ isActive: 1, postedAt: -1 });

export const Career = mongoose.model('Career', careerSchema);
