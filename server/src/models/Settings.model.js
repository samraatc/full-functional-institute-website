import mongoose from 'mongoose';

const { Schema } = mongoose;

const settingsSchema = new Schema(
  {
    key:   { type: String, unique: true, required: true, trim: true },
    value: { type: Schema.Types.Mixed, required: true },
    group: {
      type: String,
      enum: ['seo', 'contact', 'social', 'ui', 'email'],
      required: true,
    },
  },
  { timestamps: true }
);

settingsSchema.index({ key: 1 }, { unique: true });
settingsSchema.index({ group: 1 });

export const Settings = mongoose.model('Settings', settingsSchema);
