import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import { User }    from '../models/User.model.js';
import { Course }  from '../models/Course.model.js';
import { Admission } from '../models/Admission.model.js';

let adminToken;
let testCourseId;
let testAdmissionId;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Create admin
  await User.deleteOne({ email: 'adm.test@dcc.com' });
  await User.create({ name: 'Adm', email: 'adm.test@dcc.com', password: 'TestPass@123', role: 'admin' });
  const login = await request(app).post('/api/auth/login')
    .send({ email: 'adm.test@dcc.com', password: 'TestPass@123' });
  adminToken = login.body.data.accessToken;

  // Create test course
  const course = await Course.create({
    title: 'Test Course for Admissions', slug: `tc-adm-${Date.now()}`,
    code: 'TC99', category: 'computer', duration: '3 Months',
    durationMonths: 3, fees: { lumpsum: 1500 },
  });
  testCourseId = course._id.toString();
});

afterAll(async () => {
  await User.deleteOne({ email: 'adm.test@dcc.com' });
  await Course.deleteOne({ code: 'TC99' });
  if (testAdmissionId) await Admission.findByIdAndDelete(testAdmissionId);
  await mongoose.disconnect();
});

describe('POST /api/admissions', () => {
  it('returns 400 for invalid phone number', async () => {
    const res = await request(app).post('/api/admissions').send({
      studentName: 'Riya', email: 'riya@test.com', phone: '12345',
      dob: '2005-01-01', address: 'Test Address', courseId: testCourseId,
    });
    expect(res.status).toBe(400);
    expect(res.body.errors.some((e) => e.field === 'phone')).toBe(true);
  });

  it('returns 400 for invalid courseId', async () => {
    const res = await request(app).post('/api/admissions').send({
      studentName: 'Riya', email: 'riya@test.com', phone: '9876543210',
      dob: '2005-01-01', address: 'Test Address', courseId: 'not-a-valid-id',
    });
    expect(res.status).toBe(400);
  });

  it('returns 400 for missing required fields', async () => {
    const res = await request(app).post('/api/admissions').send({ studentName: 'Only Name' });
    expect(res.status).toBe(400);
    expect(Array.isArray(res.body.errors)).toBe(true);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });

  it('returns 201 with regNo for valid submission', async () => {
    const res = await request(app).post('/api/admissions').send({
      studentName: 'Riya Kumari', fatherName: 'Ram Kumar',
      dob: '2005-06-15', gender: 'female',
      email: `riya.${Date.now()}@test.com`, phone: '9876543210',
      address: 'Ward 5, Jehanabad', district: 'Jehanabad',
      courseId: testCourseId,
    });
    expect(res.status).toBe(201);
    expect(res.body.data.regNo).toMatch(/^DCC-\d{4}-\d{4}$/);
    testAdmissionId = res.body.data._id;
  });
});

describe('GET /api/admissions/verify/:regNo', () => {
  it('returns 404 for non-existent regNo', async () => {
    const res = await request(app).get('/api/admissions/verify/DCC-9999-9999');
    expect(res.status).toBe(404);
  });

  it('returns 200 with student data for valid regNo', async () => {
    if (!testAdmissionId) return;
    const adm = await Admission.findById(testAdmissionId);
    const res = await request(app).get(`/api/admissions/verify/${adm.regNo}`);
    expect(res.status).toBe(200);
    expect(res.body.data.studentName).toBe('Riya Kumari');
    expect(res.body.data.status).toBe('pending');
  });
});

describe('GET /api/admissions (admin)', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).get('/api/admissions');
    expect(res.status).toBe(401);
  });

  it('returns 200 with pagination for admin', async () => {
    const res = await request(app)
      .get('/api/admissions')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.pagination).toBeDefined();
  });
});

describe('PATCH /api/admissions/:id/status', () => {
  it('returns 401 without token', async () => {
    const res = await request(app)
      .patch(`/api/admissions/${testAdmissionId}/status`)
      .send({ status: 'enrolled' });
    expect(res.status).toBe(401);
  });

  it('updates status with valid token', async () => {
    if (!testAdmissionId) return;
    const res = await request(app)
      .patch(`/api/admissions/${testAdmissionId}/status`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ status: 'enrolled', remarks: 'Fee received' });
    expect(res.status).toBe(200);
    expect(res.body.data.status).toBe('enrolled');
  });
});
