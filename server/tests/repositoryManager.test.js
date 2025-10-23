import { jest } from '@jest/globals';

// tests/PostgresqlRepository.test.js
import Repo from '../adapters/outbound.js';
const { CardRepository, MoveRepository } = Repo

describe('CardRepository', () => {
  let repo;
  let mockPool;

  beforeEach(() => {
    mockPool = {
      query: jest.fn(),
      connect: jest.fn()
    };
    repo = new CardRepository();
    repo.pool = mockPool;
  });

  test('queryUpdate should build and execute correct query', async () => {
    mockPool.query.mockResolvedValue({ rows: [{ id: 1, name: 'Pikachu' }] });
    const item = { identifier: 1, updateInfo: { name: 'Raichu', hp: 50 } };
    const result = await repo.queryUpdate(item);

    // Check the parameters passed to the query
    const calledParams = mockPool.query.mock.calls[0][1];
    expect(calledParams).toEqual(['Raichu', 50, 1]);

    // Check the returned mock result
    expect(result.rows[0].name).toBe('Pikachu');
  });


  test('queryInsert should insert card and moves in transaction', async () => {
    const card = { 
      name: 'Charmander', 
      type: 'Fire', 
      hp: 100, 
      moves: [{ name: 'Flame', damage: 20 }] 
    };

    const mockClient = {
      query: jest.fn()
        .mockResolvedValueOnce({ rows: [{ id: 1, name: 'Charmander', type: 'Fire', hp: 100 }] }) // card insert
        .mockResolvedValueOnce({ rows: [{ id: 1, card_id: 1, name: 'Flame', damage: 20 }] })  // move insert
        .mockResolvedValueOnce({}), // COMMIT
      release: jest.fn(),
    };

    mockPool.connect.mockResolvedValue(mockClient);
    repo.pool = mockPool;

    const result = await repo.queryInsert(card);

    // The first query result is the inserted card
    expect(result.name).toBe('Flame');

    // Check transaction steps
    expect(mockClient.query).toHaveBeenCalledWith('BEGIN');
    expect(mockClient.query).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO cards'),
      ['Charmander', 'Fire', 100]
    );
    expect(mockClient.query).toHaveBeenCalledWith(
      expect.stringContaining('INSERT INTO moves'),
      [1, 'Flame', 20]
    );
    expect(mockClient.query).toHaveBeenCalledWith('COMMIT');
    expect(mockClient.release).toHaveBeenCalled();
  });


  test('queryDelete should delete card', async () => {
    mockPool.query.mockResolvedValue({ rowCount: 1 });
    const pk = { id: 42 };
    const result = await repo.queryDelete(pk);
    expect(mockPool.query).toHaveBeenCalledWith('DELETE FROM cards WHERE id = $1;', [42]);
  });

  test('queryGet should get card', async () => {
    mockPool.query.mockResolvedValue({ rows: [{ id: 1, name: 'Bulbasaur' }] });
    const pk = { id: 1 };
    const result = await repo.queryGet(pk);
    expect(mockPool.query).toHaveBeenCalledWith(expect.stringContaining('SELECT * FROM cards'), [1]);
  });

  test('queryGetAll should get all cards', async () => {
    mockPool.query.mockResolvedValue({ rows: [] });
    const result = await repo.queryGetAll();
    expect(mockPool.query).toHaveBeenCalledWith(expect.stringContaining('SELECT * FROM cards'));
  });
});

describe('MoveRepository', () => {
  let repo;
  let mockPool;

  beforeEach(() => {
    mockPool = { query: jest.fn() };
    repo = new MoveRepository();
    repo.pool = mockPool;
  });

  test('queryInsert should insert move', async () => {
    mockPool.query.mockResolvedValue({ rows: [{ id: 1, name: 'Tackle' }] });
    const item = { name: 'Tackle', damage: 10 };
    const result = await repo.queryInsert(item);
    expect(mockPool.query).toHaveBeenCalledWith(expect.stringContaining('INSERT INTO moves'), ['Tackle', 10]);
    expect(result.rows[0].name).toBe('Tackle');
  });

  test('queryUpdate should build correct query', async () => {
    mockPool.query.mockResolvedValue({ rows: [{ id: 1, name: 'Punch' }] });
    const item = { id: 1, updateInfo: { name: 'Kick', damage: 15 } };

    await repo.queryUpdate(item);

    // Check that the parameters passed to the query are correct
    const calledParams = mockPool.query.mock.calls[0][1];
    expect(calledParams).toEqual(['Kick', 15, 1]);
  });

  test('queryDelete should delete move', async () => {
    mockPool.query.mockResolvedValue({ rowCount: 1 });
    const pk = { id: 1, name: 'Kick' };
    await repo.queryDelete(pk);
    expect(mockPool.query).toHaveBeenCalledWith(
      'DELETE FROM moves WHERE id = $1 and id = $2;',
      [1, 'Kick']
    );
  });

  test('queryGet should get move', async () => {
    mockPool.query.mockResolvedValue({ rows: [{ id: 1, name: 'Kick' }] });
    const pk = { id: 1, name: 'Kick' };
    const result = await repo.queryGet(pk);
    expect(mockPool.query).toHaveBeenCalledWith(
      'SELECT * FROM moves WHERE id = $1 AND name = $2;',
      [1, 'Kick']
    );
  });

  test('queryGetAll should get all moves', async () => {
    mockPool.query.mockResolvedValue({ rows: [] });
    await repo.queryGetAll();
    expect(mockPool.query).toHaveBeenCalledWith('SELECT * FROM moves');
  });
});
