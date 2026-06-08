import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import { User } from '../models/User.model.js';
import { Settings } from '../models/Settings.model.js';

let adminToken;
let viewerToken;
const testKey = 'contact_phone';

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteOne({ email: 'set.admin@dcc.com' });
  await User.deleteOne({ email: 'set.viewer@dcc.com' });
  await User.create({ name: 'SetAdmin', email: 'set.admin@dcc.com', password: 'TestPass@123', role: 'admin' });
  await User.create({ name: 'SetViewer', email: 'set.viewer@dcc.com', password: 'TestPass@123', role: 'viewer' });

  const adminLogin = await request(app).post('/api/auth/login')
    .send({ email: 'set.admin@dcc.com', password: 'TestPass@123' });
  adminToken = adminLogin.body.data.accessToken;

  const viewerLogin = await request(app).post('/api/auth/login')
    .send({ email: 'set.viewer@dcc.com', password: 'TestPass@123' });
  viewerToken = viewerLogin.body.data.accessToken;

  // Ensure baseline value exists
  await Settings.findOneAndUpdate(
    { key: testKey },
    { key: testKey, value: '+91-9999999999', group: 'contact' },
    { upsert: true }
  );
});

afterAll(async () => {
  await User.deleteOne({ email: 'set.admin@dcc.com' });
  await User.deleteOne({ email: 'set.viewer@dcc.com' });
  await mongoose.disconnect();
});

describe('GET /api/settings/public', () => {
  it('returns 200 with a key-value map (no auth required)', async () => {
    const res = await request(app).get('/api/settings/public');
    expect(res.status).toBe(200);
    expect(typeof res.body.data).toBe('object');
  });

  it('does not require authentication', async () => {
    const res = await request(app).get('/api/settings/public');
    expect(res.status).not.toBe(401);
  });
});

describe('GET /api/settings (admin)', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).get('/api/settings');
    expect(res.status).toBe(401);
  });

  it('returns 403 for viewer role', async () => {
    const res = await request(app)
      .get('/api/settings')
      .set('Authorization', `Bearer ${viewerToken}`);
    expect(res.status).toBe(403);
  });

  it('returns 200 with all settings for admin', async () => {
    const res = await request(app)
      .get('/api/settings')
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
    expect(typeof res.body.data).toBe('object');
  });
});

describe('PUT /api/settings/:key', () => {
  it('returns 401 without token', async () => {
    const res = await request(app)
      .put(`/api/settings/${testKey}`)
      .send({ value: '+91-8888888888', group: 'contact' });
    expect(res.status).toBe(401);
  });

  it('returns 403 for viewer role', async () => {
    const res = await request(app)
      .put(`/api/settings/${testKey}`)
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({ value: '+91-8888888888', group: 'contact' });
    expect(res.status).toBe(403);
  });

  it('upserts the setting for admin and reflects new value', async () => {
    const newValue = `+91-700000${Math.floor(Math.random() * 9000 + 1000)}`;
    const res = await request(app)
      .put(`/api/settings/${testKey}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ value: newValue, group: 'contact' });
    expect(res.status).toBe(200);
    expect(res.body.data.value).toBe(newValue);

    const stored = await Settings.findOne({ key: testKey });
    expect(stored.value).toBe(newValue);
  });

  it('creates a new key when it does not yet exist', async () => {
    const newKey = `test_setting_${Date.now()}`;
    const res = await request(app)
      .put(`/api/settings/${newKey}`)
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ value: 'hello world', group: 'ui' });
    expect(res.status).toBe(200);
    expect(res.body.data.key).toBe(newKey);

    await Settings.deleteOne({ key: newKey });
  });
});
