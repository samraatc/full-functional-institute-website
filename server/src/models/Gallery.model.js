import mongoose from 'mongoose';

const { Schema } = mongoose;

const gallerySchema = new Schema(
  {
    title:       { type: String, trim: true },
    description: { type: String, trim: true },
    imageUrl:    { type: String, required: true },
    publicId:    { type: String, required: true },
    altText:     { type: String, trim: true },
    category: {
      type: String,
      enum: ['events', 'lab', 'classroom', 'ceremonies', 'awards', 'other'],
      default: 'other',
    },
    width:    { type: Number },
    height:   { type: Number },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

gallerySchema.index({ category: 1, isActive: 1, createdAt: -1 });

export const Gallery = mongoose.model('Gallery', gallerySchema);
