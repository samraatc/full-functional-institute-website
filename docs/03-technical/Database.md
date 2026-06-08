# Database Design
**Project:** DCC Infotech — MERN Stack Rebuild  
**Version:** 1.0 | **Date:** June 2026  

---

## 1. Database Overview

| Property | Value |
|---------|-------|
| Database | MongoDB Atlas M10 |
| ODM | Mongoose 8.x |
| Database Name | `dccinfotech` |
| Connection | Replica set (3 nodes), maxPoolSize: 10 |
| Backup | Daily automated snapshot, 7-day retention |

---

## 2. Schema Definitions

### 2.1 User
```js
// models/User.model.js
const userSchema = new Schema({
  name:      { type: String, required: true, trim: true, maxlength: 100 },
  email:     { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:  { type: String, required: true, minlength: 8, select: false },
  role:      { type: String, enum: ['superadmin','admin','editor','viewer'], default: 'viewer' },
  isActive:  { type: Boolean, default: true },
  lastLogin: { type: Date },
  avatar:    { type: String },           // Cloudinary URL
}, { timestamps: true });

// Indexes
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ isActive: 1 });

// Pre-save hook
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});
```

### 2.2 Course
```js
const feeStructureSchema = new Schema({
  lumpsum:     { type: Number, required: true },
  instalment:  { type: String },         // "1000+500" free text
  description: { type: String },
}, { _id: false });

const courseSchema = new Schema({
  title:       { type: String, required: true, trim: true, maxlength: 200 },
  slug:        { type: String, required: true, unique: true, lowercase: true },
  code:        { type: String, required: true, uppercase: true, maxlength: 20 },
  category:    { type: String, enum: ['computer','university','vocational'], required: true },
  subCategory: { type: String },         // e.g. "management", "paramedical"
  duration:    { type: String, required: true },   // "6 Months", "1 Year"
  durationMonths: { type: Number, required: true },
  fees:        { type: feeStructureSchema, required: true },
  modules:     [{ type: String }],       // Array of module descriptions
  eligibility: { type: String },
  description: { type: String },
  thumbnail:   { type: String },         // Cloudinary URL
  isFeatured:  { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true },
  displayOrder:{ type: Number, default: 0 },
  seoMeta: {
    title:       { type: String },
    description: { type: String },
    ogImage:     { type: String },
  },
}, { timestamps: true });

courseSchema.index({ slug: 1 }, { unique: true });
courseSchema.index({ category: 1, isActive: 1 });
courseSchema.index({ isFeatured: 1, isActive: 1 });
courseSchema.index({ title: 'text', modules: 'text' });
```

### 2.3 Admission
```js
const admissionSchema = new Schema({
  studentName: { type: String, required: true, trim: true },
  fatherName:  { type: String, trim: true },
  dob:         { type: Date, required: true },
  gender:      { type: String, enum: ['male','female','other'] },
  email:       { type: String, required: true, lowercase: true },
  phone:       { type: String, required: true },
  address:     { type: String, required: true },
  district:    { type: String },
  state:       { type: String, default: 'Bihar' },
  courseId:    { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  regNo:       { type: String, unique: true },   // Auto-generated: DCC-YYYY-NNNN
  status:      { type: String, enum: ['pending','enrolled','rejected','completed'], default: 'pending' },
  documents: {
    photo:   { url: String, publicId: String },
    idProof: { url: String, publicId: String },
  },
  admissionYear: { type: Number },
  remarks:     { type: String },
}, { timestamps: true });

admissionSchema.index({ regNo: 1 }, { unique: true, sparse: true });
admissionSchema.index({ email: 1 });
admissionSchema.index({ courseId: 1, status: 1 });
admissionSchema.index({ createdAt: -1 });

// Pre-save: generate regNo
admissionSchema.pre('save', async function(next) {
  if (this.isNew && !this.regNo) {
    const year = new Date().getFullYear();
    const count = await this.constructor.countDocuments({ admissionYear: year });
    this.regNo = `DCC-${year}-${String(count + 1).padStart(4, '0')}`;
    this.admissionYear = year;
  }
  next();
});
```

### 2.4 Certificate
```js
const certificateSchema = new Schema({
  certNo:      { type: String, required: true, unique: true },  // DCC-CERT-YYYY-NNNN
  studentName: { type: String, required: true },
  courseId:    { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  admissionId: { type: Schema.Types.ObjectId, ref: 'Admission' },
  courseName:  { type: String, required: true },  // Denormalised for fast lookup
  issueDate:   { type: Date, required: true, default: Date.now },
  expiryDate:  { type: Date },
  grade:       { type: String },    // A, B, C or percentage
  qrCodeUrl:   { type: String },    // Cloudinary URL of QR PNG
  pdfUrl:      { type: String },    // Cloudinary URL of PDF certificate
  isValid:     { type: Boolean, default: true },
  revokedAt:   { type: Date },
  revokedBy:   { type: Schema.Types.ObjectId, ref: 'User' },
  revokeReason:{ type: String },
  issuedBy:    { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: true });

certificateSchema.index({ certNo: 1 }, { unique: true });
certificateSchema.index({ isValid: 1 });
certificateSchema.index({ studentName: 'text' });
```

### 2.5 Blog
```js
const blogSchema = new Schema({
  title:     { type: String, required: true, trim: true, maxlength: 200 },
  slug:      { type: String, required: true, unique: true, lowercase: true },
  content:   { type: String, required: true },   // HTML from React Quill
  excerpt:   { type: String, maxlength: 300 },
  author:    { type: String, default: 'DCC Infotech' },
  authorId:  { type: Schema.Types.ObjectId, ref: 'User' },
  category:  { type: String, required: true },
  tags:      [{ type: String, lowercase: true, trim: true }],
  thumbnail: { url: String, publicId: String, alt: String },
  isPublished:{ type: Boolean, default: false },
  publishedAt:{ type: Date },
  viewCount: { type: Number, default: 0 },
  seoMeta: {
    title:       String,
    description: String,
    ogImage:     String,
  },
}, { timestamps: true });

blogSchema.index({ slug: 1 }, { unique: true });
blogSchema.index({ isPublished: 1, publishedAt: -1 });
blogSchema.index({ category: 1, isPublished: 1 });
blogSchema.index({ title: 'text', content: 'text', tags: 'text' });
```

### 2.6 Contact (Enquiry)
```js
const contactSchema = new Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, lowercase: true },
  phone:   { type: String },
  subject: { type: String, trim: true },
  message: { type: String, required: true, maxlength: 2000 },
  source:  { type: String, enum: ['contact-page','sidebar-widget','course-page','home'], default: 'contact-page' },
  status:  { type: String, enum: ['new','read','replied'], default: 'new' },
  repliedAt: { type: Date },
  repliedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  ipAddress: { type: String },
}, { timestamps: true });

contactSchema.index({ status: 1, createdAt: -1 });
contactSchema.index({ email: 1 });
```

### 2.7 Franchise
```js
const franchiseSchema = new Schema({
  ownerName:   { type: String, required: true },
  orgName:     { type: String, required: true },
  email:       { type: String, required: true, lowercase: true },
  phone:       { type: String, required: true },
  altPhone:    { type: String },
  address:     { type: String },
  district:    { type: String, required: true },
  state:       { type: String, required: true },
  pincode:     { type: String },
  message:     { type: String },
  centreCode:  { type: String, unique: true, sparse: true },  // Assigned on approval
  status:      { type: String, enum: ['applied','under-review','approved','rejected'], default: 'applied' },
  isVerified:  { type: Boolean, default: false },
  isActive:    { type: Boolean, default: false },
  coordinates: { lat: Number, lng: Number },  // For map display
  approvedBy:  { type: Schema.Types.ObjectId, ref: 'User' },
  approvedAt:  { type: Date },
}, { timestamps: true });

franchiseSchema.index({ centreCode: 1 }, { unique: true, sparse: true });
franchiseSchema.index({ district: 1, isActive: 1 });
franchiseSchema.index({ status: 1 });
```

### 2.8 Testimonial
```js
const testimonialSchema = new Schema({
  studentName: { type: String, required: true },
  courseName:  { type: String, required: true },
  courseId:    { type: Schema.Types.ObjectId, ref: 'Course' },
  rating:      { type: Number, min: 1, max: 5, required: true },
  comment:     { type: String, required: true, maxlength: 500 },
  photo:       { url: String, publicId: String },
  isActive:    { type: Boolean, default: false },  // Must be approved
  displayOrder:{ type: Number, default: 0 },
}, { timestamps: true });

testimonialSchema.index({ isActive: 1, displayOrder: 1 });
```

### 2.9 Gallery
```js
const gallerySchema = new Schema({
  title:    { type: String, trim: true },
  imageUrl: { type: String, required: true },
  publicId: { type: String, required: true },
  altText:  { type: String },
  category: { type: String, enum: ['events','lab','classroom','ceremonies','awards','other'], default: 'other' },
  width:    { type: Number },
  height:   { type: Number },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

gallerySchema.index({ category: 1, isActive: 1, createdAt: -1 });
```

### 2.10 Placement
```js
const placementSchema = new Schema({
  studentName: { type: String, required: true },
  company:     { type: String, required: true },
  designation: { type: String, required: true },
  batch:       { type: Number, required: true },  // Year: 2023
  course:      { type: String },
  courseId:    { type: Schema.Types.ObjectId, ref: 'Course' },
  photo:       { url: String, publicId: String },
  location:    { type: String },
  package:     { type: String },  // Optional CTC display
  isPublished: { type: Boolean, default: true },
}, { timestamps: true });

placementSchema.index({ isPublished: 1, batch: -1 });
placementSchema.index({ studentName: 'text', company: 'text' });
```

### 2.11 Career
```js
const careerSchema = new Schema({
  title:       { type: String, required: true },
  description: { type: String, required: true },
  type:        { type: String, enum: ['full-time','part-time','contract','intern'], required: true },
  location:    { type: String, default: 'Jehanabad, Bihar' },
  experience:  { type: String },
  salary:      { type: String },
  isActive:    { type: Boolean, default: true },
  postedAt:    { type: Date, default: Date.now },
  closingDate: { type: Date },
  applications:[{
    name:    String,
    email:   String,
    phone:   String,
    message: String,
    resumeUrl: String,
    appliedAt: { type: Date, default: Date.now },
  }],
}, { timestamps: true });

careerSchema.index({ isActive: 1, postedAt: -1 });
```

### 2.12 Settings
```js
const settingsSchema = new Schema({
  key:   { type: String, unique: true, required: true },
  value: { type: Schema.Types.Mixed, required: true },
  group: { type: String, enum: ['seo','contact','social','ui','email'], required: true },
}, { timestamps: true });

// Seed defaults:
// { key: 'site_title',        value: 'DCC Infotech',   group: 'seo' }
// { key: 'site_description',  value: '...',            group: 'seo' }
// { key: 'announcement_bar',  value: { text:'', show: false }, group: 'ui' }
// { key: 'contact_phone',     value: '+91 9934903689', group: 'contact' }
// { key: 'social_facebook',   value: '',               group: 'social' }
```

---

## 3. Entity Relationship Summary

```
courses ──< admissions       (one course → many admissions)
admissions ──< certificates  (one admission → one certificate)
courses ──< certificates     (direct course reference on cert)
users ──< certificates       (issuedBy)
users ──< blogs              (authorId)
users ──< contacts           (repliedBy)
users ──< franchises         (approvedBy)
```

---

## 4. Indexing Strategy

| Collection | Index | Type | Purpose |
|-----------|-------|------|---------|
| users | email | unique | Login lookup |
| courses | slug | unique | URL routing |
| courses | category + isActive | compound | Course filter |
| courses | title + modules | text | Search |
| admissions | regNo | unique | Admission verify |
| admissions | courseId + status | compound | Admin filter |
| admissions | createdAt | -1 | Admin inbox sort |
| certificates | certNo | unique | Certificate verify |
| blogs | slug | unique | Blog routing |
| blogs | isPublished + publishedAt | compound | Blog listing |
| blogs | title + content + tags | text | Blog search |
| contacts | status + createdAt | compound | Enquiry inbox |
| franchises | centreCode | unique sparse | Centre verify |
| franchises | district + isActive | compound | Centre map |
| gallery | category + isActive | compound | Gallery filter |
| placements | isPublished + batch | compound | Placement list |

---

## 5. Migration & Seeding

```js
// scripts/seed.js — run once on fresh install
await User.create({ name:'Admin', email:'admin@dccinfotech.com', password:'TempPass@123', role:'superadmin' });
await Settings.insertMany([...defaultSettings]);
console.log('Seed complete. Change admin password immediately!');
```

### Data Migration (from existing WordPress site)
- Course data: manually entered by admin via admin panel (25+ courses)
- Student records: NOT migrated (historical data stays in legacy system)
- Blog posts: admin can copy-paste into new editor
- Gallery images: re-upload via admin media manager
- No automated WordPress data migration tool required
