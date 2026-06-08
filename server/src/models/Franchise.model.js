import mongoose from 'mongoose';

const { Schema } = mongoose;

const franchiseSchema = new Schema(
  {
    ownerName:   { type: String, required: true, trim: true },
    orgName:     { type: String, required: true, trim: true },
    email:       { type: String, required: true, lowercase: true, trim: true },
    phone:       { type: String, required: true, trim: true },
    altPhone:    { type: String, trim: true },
    address:     { type: String, trim: true },
    district:    { type: String, required: true, trim: true },
    state:       { type: String, required: true, trim: true },
    pincode:     { type: String, trim: true },
    message:     { type: String, trim: true },
    centreCode:  { type: String, unique: true, sparse: true, trim: true },
    status:      {
      type: String,
      enum: ['applied', 'under-review', 'approved', 'rejected'],
      default: 'applied',
    },
    isVerified:  { type: Boolean, default: false },
    isActive:    { type: Boolean, default: false },
    coordinates: { lat: Number, lng: Number },
    approvedBy:  { type: Schema.Types.ObjectId, ref: 'User' },
    approvedAt:  { type: Date },
  },
  { timestamps: true }
);

franchiseSchema.index({ centreCode: 1 }, { unique: true, sparse: true });
franchiseSchema.index({ district: 1, isActive: 1 });
franchiseSchema.index({ status: 1 });

export const Franchise = mongoose.model('Franchise', franchiseSchema);
