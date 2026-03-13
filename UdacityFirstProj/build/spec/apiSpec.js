"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const index_1 = __importDefault(require("../src/index"));
const request = (0, supertest_1.default)(index_1.default);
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
