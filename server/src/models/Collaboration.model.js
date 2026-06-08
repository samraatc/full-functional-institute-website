import mongoose from 'mongoose';
const { Schema } = mongoose;

const collaborationSchema = new Schema(
  {
    name:         { type: String, required: true, trim: true },
    logoUrl:      { type: String },
    publicId:     { type: String },
    website:      { type: String, trim: true },
    description:  { type: String, trim: true },
    category:     { type: String, trim: true, default: 'partner' }, // partner | hiring | university | certification
    displayOrder: { type: Number, default: 0 },
    isActive:     { type: Boolean, default: true },
  },
  { timestamps: true }
);
collaborationSchema.index({ isActive: 1, displayOrder: 1 });

export const Collaboration = mongoose.model('Collaboration', collaborationSchema);
