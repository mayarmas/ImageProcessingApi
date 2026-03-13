import supertest from 'supertest';
import app from '../src/index';

const request = supertest(app);

describe('GET /api/images (beginner tests)', () => {
  it('gives 200 for a valid image request', async () => {
    const res = await request.get('/api/images?filename=image&width=200&height=150');
    expect(res.status).toBe(200);
    expect(res.header['content-type']).toMatch(/image\/jpeg/);
  });

  it('gives 404 if the source image does not exist', async () => {
    const res = await request.get('/api/images?filename=not_here&width=200&height=150');
    expect(res.status).toBe(404);
  });

  it('gives 400 if width is missing', async () => {
    const res = await request.get('/api/images?filename=image&height=150');
    expect(res.status).toBe(400);
  });

  it('gives 400 if height is missing', async () => {
    const res = await request.get('/api/images?filename=image&width=200');
    expect(res.status).toBe(400);
  });
});
