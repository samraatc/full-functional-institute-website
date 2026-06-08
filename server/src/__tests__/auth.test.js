import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import { User } from '../models/User.model.js';

let adminToken;
let refreshCookie;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  // Create test admin
  await User.deleteOne({ email: 'test.admin@dcc.com' });
  await User.create({
    name:     'Test Admin',
    email:    'test.admin@dcc.com',
    password: 'TestPass@123',
    role:     'superadmin',
  });
});

afterAll(async () => {
  await User.deleteOne({ email: 'test.admin@dcc.com' });
  await mongoose.disconnect();
});

describe('POST /api/auth/login', () => {
  it('returns 400 for invalid email format', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'not-email', password: 'pass' });
    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('returns 401 for wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test.admin@dcc.com', password: 'WrongPass' });
    expect(res.status).toBe(401);
  });

  it('returns 401 for non-existent user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nobody@dcc.com', password: 'AnyPass@123' });
    expect(res.status).toBe(401);
  });

  it('returns 200 with accessToken for valid credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'test.admin@dcc.com', password: 'TestPass@123' });
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.accessToken).toBeTruthy();
    expect(res.body.data.user.role).toBe('superadmin');
    // Refresh cookie set
    const setCookie = res.headers['set-cookie'];
    expect(setCookie).toBeDefined();
    expect(setCookie.some((c) => c.startsWith('refresh_token='))).toBe(true);
    adminToken  = res.body.data.accessToken;
    refreshCookie = setCookie.find((c) => c.startsWith('refresh_token='));
  });
});

describe('POST /api/auth/refresh', () => {
  it('returns 401 without refresh cookie', async () => {
    const res = await request(app).post('/api/auth/refresh');
    expect(res.status).toBe(401);
  });

  it('returns new accessToken with valid refresh cookie', async () => {
    const res = await request(app)
      .post('/api/auth/refresh')
      .set('Cookie', refreshCookie);
    expect(res.status).toBe(200);
    expect(res.body.data.accessToken).toBeTruthy();
  });
});

describe('POST /api/auth/logout', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).post('/api/auth/logout');
    expect(res.status).toBe(401);
  });

  it('clears refresh cookie with valid token', async () => {
    const res = await request(app)
      .post('/api/auth/logout')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    const cookies = res.headers['set-cookie'] || [];
    expect(cookies.some((c) => c.includes('refresh_token=;')
      || c.includes('Max-Age=0'))).toBeTruthy();
  });
});
