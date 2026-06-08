import mongoose from 'mongoose';

const { Schema } = mongoose;

const admissionSchema = new Schema(
  {
    studentName:   { type: String, required: true, trim: true },
    fatherName:    { type: String, trim: true },
    dob:           { type: Date, required: true },
    gender:        { type: String, enum: ['male', 'female', 'other'] },
    email:         { type: String, required: true, lowercase: true, trim: true },
    phone:         { type: String, required: true, trim: true },
    address:       { type: String, required: true, trim: true },
    district:      { type: String, trim: true },
    state:         { type: String, default: 'Bihar', trim: true },
    courseId:      { type: Schema.Types.ObjectId, ref: 'Course', required: true },
    regNo:         { type: String, unique: true, sparse: true },
    status:        {
      type: String,
      enum: ['pending', 'enrolled', 'rejected', 'completed'],
      default: 'pending',
    },
    documents: {
      photo:   { url: String, publicId: String },
      idProof: { url: String, publicId: String },
    },
    admissionYear: { type: Number },
    remarks:       { type: String, trim: true },
  },
  { timestamps: true }
);

admissionSchema.index({ regNo: 1 }, { unique: true, sparse: true });
admissionSchema.index({ email: 1 });
admissionSchema.index({ courseId: 1, status: 1 });
admissionSchema.index({ createdAt: -1 });

// Auto-generate regNo: DCC-YYYY-NNNN
admissionSchema.pre('save', async function (next) {
  if (this.isNew && !this.regNo) {
    const year = new Date().getFullYear();
    const count = await this.constructor.countDocuments({ admissionYear: year });
    this.regNo = `DCC-${year}-${String(count + 1).padStart(4, '0')}`;
    this.admissionYear = year;
  }
  next();
});

export const Admission = mongoose.model('Admission', admissionSchema);
