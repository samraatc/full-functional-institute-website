import mongoose from 'mongoose';

const { Schema } = mongoose;

const contactSchema = new Schema(
  {
    name:      { type: String, required: true, trim: true },
    email:     { type: String, required: true, lowercase: true, trim: true },
    phone:     { type: String, trim: true },
    subject:   { type: String, trim: true },
    message:   { type: String, required: true, maxlength: 2000, trim: true },
    source:    {
      type: String,
      enum: ['contact-page', 'sidebar-widget', 'course-page', 'home'],
      default: 'contact-page',
    },
    status:    { type: String, enum: ['new', 'read', 'replied'], default: 'new' },
    repliedAt: { type: Date },
    repliedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    ipAddress: { type: String },
  },
  { timestamps: true }
);

contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ email: 1 });

export const Contact = mongoose.model('Contact', contactSchema);
