import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../app.js';
import { User } from '../models/User.model.js';
import { Blog } from '../models/Blog.model.js';

let editorToken;
let viewerToken;
let testBlogId;
let testSlug;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await User.deleteOne({ email: 'editor.test@dcc.com' });
  await User.deleteOne({ email: 'viewer.test@dcc.com' });
  await User.create({ name: 'Editor', email: 'editor.test@dcc.com', password: 'TestPass@123', role: 'editor' });
  await User.create({ name: 'Viewer', email: 'viewer.test@dcc.com', password: 'TestPass@123', role: 'viewer' });

  const editorLogin = await request(app).post('/api/auth/login')
    .send({ email: 'editor.test@dcc.com', password: 'TestPass@123' });
  editorToken = editorLogin.body.data.accessToken;

  const viewerLogin = await request(app).post('/api/auth/login')
    .send({ email: 'viewer.test@dcc.com', password: 'TestPass@123' });
  viewerToken = viewerLogin.body.data.accessToken;

  testSlug = `test-blog-${Date.now()}`;
});

afterAll(async () => {
  await User.deleteOne({ email: 'editor.test@dcc.com' });
  await User.deleteOne({ email: 'viewer.test@dcc.com' });
  if (testBlogId) await Blog.findByIdAndDelete(testBlogId);
  await mongoose.disconnect();
});

describe('GET /api/blogs', () => {
  it('returns 200 with paginated published posts', async () => {
    const res = await request(app).get('/api/blogs');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.pagination).toBeDefined();
  });
});

describe('POST /api/blogs', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).post('/api/blogs').send({
      title: 'Test Post', slug: testSlug, content: 'Body content', category: 'news',
    });
    expect(res.status).toBe(401);
  });

  it('returns 403 for viewer role (insufficient permissions)', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .set('Authorization', `Bearer ${viewerToken}`)
      .send({ title: 'Test Post', slug: testSlug, content: 'Body content', category: 'news' });
    expect(res.status).toBe(403);
  });

  it('returns 400 for missing required fields', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .set('Authorization', `Bearer ${editorToken}`)
      .send({ title: 'Only Title' });
    expect(res.status).toBe(400);
    expect(Array.isArray(res.body.errors)).toBe(true);
  });

  it('returns 201 for editor with valid payload', async () => {
    const res = await request(app)
      .post('/api/blogs')
      .set('Authorization', `Bearer ${editorToken}`)
      .send({
        title: 'How to Choose the Right Computer Course',
        slug: testSlug,
        content: 'Full article content goes here describing course selection tips.',
        excerpt: 'A short guide to choosing courses.',
        category: 'guides',
        tags: ['courses', 'career'],
      });
    expect(res.status).toBe(201);
    expect(res.body.data.slug).toBe(testSlug);
    expect(res.body.data.isPublished).toBe(false);
    testBlogId = res.body.data._id;
  });
});

describe('GET /api/blogs/:slug', () => {
  it('returns 404 for non-existent slug', async () => {
    const res = await request(app).get('/api/blogs/no-such-post-slug-xyz');
    expect(res.status).toBe(404);
  });

  it('returns 200 with the post for a valid slug', async () => {
    const res = await request(app).get(`/api/blogs/${testSlug}`);
    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('How to Choose the Right Computer Course');
  });
});

describe('PATCH /api/blogs/:id/publish', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).patch(`/api/blogs/${testBlogId}/publish`);
    expect(res.status).toBe(401);
  });

  it('toggles publish status for editor', async () => {
    const res = await request(app)
      .patch(`/api/blogs/${testBlogId}/publish`)
      .set('Authorization', `Bearer ${editorToken}`);
    expect(res.status).toBe(200);
    expect(res.body.data.isPublished).toBe(true);
    expect(res.body.data.publishedAt).toBeTruthy();
  });
});

describe('PUT /api/blogs/:id', () => {
  it('updates the post for editor', async () => {
    const res = await request(app)
      .put(`/api/blogs/${testBlogId}`)
      .set('Authorization', `Bearer ${editorToken}`)
      .send({
        title: 'How to Choose the Right Computer Course (Updated)',
        slug: testSlug,
        content: 'Updated full article content with more detail than before.',
        category: 'guides',
      });
    expect(res.status).toBe(200);
    expect(res.body.data.title).toMatch(/Updated/);
  });
});

describe('DELETE /api/blogs/:id', () => {
  it('returns 401 without token', async () => {
    const res = await request(app).delete(`/api/blogs/${testBlogId}`);
    expect(res.status).toBe(401);
  });

  it('soft-deletes (or removes) the post for editor', async () => {
    const res = await request(app)
      .delete(`/api/blogs/${testBlogId}`)
      .set('Authorization', `Bearer ${editorToken}`);
    expect([200, 204]).toContain(res.status);
  });
});
