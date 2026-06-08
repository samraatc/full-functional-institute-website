import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/dcc_test');
});

afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.disconnect();
});

describe('GET /api/health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.status).toBe('ok');
  });
});

describe('Courses API', () => {
  it('GET /api/courses → 200 with empty array initially', async () => {
    const res = await request(app).get('/api/courses');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it('GET /api/courses/nonexistent-slug → 404', async () => {
    const res = await request(app).get('/api/courses/nonexistent-course-slug');
    expect(res.status).toBe(404);
  });

  it('POST /api/courses without token → 401', async () => {
    const res = await request(app)
      .post('/api/courses')
      .send({ title: 'Test Course' });
    expect(res.status).toBe(401);
  });
});

describe('Admissions API', () => {
  it('GET /api/admissions without token → 401', async () => {
    const res = await request(app).get('/api/admissions');
    expect(res.status).toBe(401);
  });

  it('POST /api/admissions with invalid data → 400', async () => {
    const res = await request(app)
      .post('/api/admissions')
      .send({ studentName: 'T', email: 'not-an-email', phone: '1234', courseId: 'invalid' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(Array.isArray(res.body.errors)).toBe(true);
  });

  it('GET /api/admissions/verify/INVALID → 404', async () => {
    const res = await request(app).get('/api/admissions/verify/DCC-9999-9999');
    expect(res.status).toBe(404);
  });
});

describe('Auth API', () => {
  it('POST /api/auth/login with wrong creds → 401', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'wrong@test.com', password: 'wrongpassword' });
    expect(res.status).toBe(401);
  });

  it('POST /api/auth/login with invalid body → 400', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'not-an-email' });
    expect(res.status).toBe(400);
  });
});

describe('Certificates API', () => {
  it('GET /api/certificates/verify/INVALID → 404', async () => {
    const res = await request(app).get('/api/certificates/verify/DCC-CERT-9999-9999');
    expect(res.status).toBe(404);
  });
});

describe('Contacts API', () => {
  it('POST /api/contacts with valid data → 201', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({
        name:    'Test User',
        email:   'test@example.com',
        message: 'This is a test enquiry from the integration test suite.',
      });
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it('POST /api/contacts with missing fields → 400', async () => {
    const res = await request(app)
      .post('/api/contacts')
      .send({ name: 'Only Name' });
    expect(res.status).toBe(400);
  });
});
