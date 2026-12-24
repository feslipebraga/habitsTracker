import { beforeEach, describe, it, expect } from 'vitest'
import request from 'supertest'
import { app } from './app.js'
import { db } from './db.js'

if (process.env.DB_PATH !== ':memory:') {
  throw new Error('Tests must use the in-memory database');
}

beforeEach(() => {
    db.exec('DELETE FROM habits')
})
 
describe('POST /habits', () => {
    it('creates a habit', async () => {
        const res = await request(app)
            .post('/habits')
            .send({ name: ' ler  '})

        expect(res.status).toBe(201);
        expect(res.body.name).toBe('ler')
    })

    it('rejects an empty name', async () => {
        const res = await request(app)
            .post('/habits')
            .send({ name: "   "})

        expect(res.status).toBe(400);
    })
})

describe('GET /habits/:id', () => {
        it('returns a habit by id', async () => {
        const habit = await request(app)
            .post('/habits')
            .send({ name: 'meditar'})

        const res = await request(app)
            .get(`/habits/${habit.body.id}`)
        
        expect(res.status).toBe(200)
        expect(res.body.name).toBe("meditar")
    })

    it('returns 404 when the habit does not exist', async () => {
        const res = await request(app)
            .get('/habits/999')
        
        expect(res.status).toBe(404)
    })
})
