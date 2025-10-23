import { jest } from '@jest/globals';

import request from 'supertest';
import app from '../server.js'; // adjust path to your main express app


import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from the root folder (adjust the relative path as needed)
dotenv.config({ path: path.resolve(process.cwd(), '../.env') });

console.log('DATABASE_URL:', process.env.DATABASE_URL);


const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

beforeAll(async () => {
  // Recreate schema for a clean state
  await pool.query(`TRUNCATE moves, cards RESTART IDENTITY CASCADE;`);
  console.log('passsed 1 tset before')
});

beforeAll(async () => {
  let connected = false;
  while (!connected) {
    try {
      await pool.query('SELECT 1');
      connected = true;
    } catch {
      console.log('failed test before')
      await new Promise(r => setTimeout(r, 100)); // wait 100ms
    }
  }
  await pool.query('TRUNCATE moves, cards RESTART IDENTITY CASCADE;');
});

afterAll(async () => {
  await pool.end();
});

describe('🧩 Integration Test: Full Card Flow', () => {
  let createdCardId;

  test('POST /cards → creates a card with moves', async () => {
    const res = await request(app)
      .post('/cards')
      .send({
        name: 'Charmander',
        type: 'Fire',
        hp: 120,
        moves: [
          { name: 'Flame', damage: 30 },
          { name: 'Scratch', damage: 10 }
        ]
      })
      .expect(201);
      console.log(res)

    expect(res.body.name).toBe('Charmander');
    expect(res.body.moves).toHaveLength(2);
    createdCardId = res.body.id;
  });

  test('GET /cards → returns all cards', async () => {
    const res = await request(app).get('/cards').expect(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0].name).toBe('Charmander');
  });

  test('GET /cards/:id → returns a single card', async () => {
    const res = await request(app).get(`/cards/${createdCardId}`).expect(200);
    expect(res.body.name).toBe('Charmander');
    expect(res.body.moves[0].name).toBe('Flame');
  });

  test('PUT /cards/:id → updates a card', async () => {
    const res = await request(app)
      .put(`/cards/${createdCardId}`)
      .send({ name: 'Charmeleon', hp: 150 })
      .expect(200);

    expect(res.body.name).toBe('Charmeleon');
    expect(res.body.hp).toBe(150);
  });

  test('DELETE /cards/:id → deletes a card', async () => {
    await request(app).delete(`/cards/${createdCardId}`).expect(204);

    const res = await request(app).get(`/cards/${createdCardId}`).expect(404);
    expect(res.body.error).toBeDefined();
  });
});
