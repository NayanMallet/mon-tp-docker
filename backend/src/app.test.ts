import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from './app';

describe('API Routes', () => {
    it('GET /health returns 200 and status ok', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('status', 'ok');
        expect(response.body).toHaveProperty('uptime');
    });

    it('GET /api returns greeting message', async () => {
        const response = await request(app).get('/api');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ message: 'Hello depuis le backend !' });
    });
});