// Default-exported modules
import Ports from '../ports/outbound.js';
import Config from '../ports/config.js';

const { ICardRepository, IMoveRepository } = Ports;
const { pool } = Config;

/**
 * ------------------------------
 * Card Adapters
 * ------------------------------
 */

class CardRepository extends ICardRepository {
  async queryUpdate(item) {
    const { id, updateInfo } = item;
    const keys = Object.keys(updateInfo);

    console.log('updaing the care', item)

    if (keys.length === 0) throw new Error('Nothing to update!');

    const setString = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const values = keys.map(key => updateInfo[key]);
    values.push(id);

    const query = `
      UPDATE cards
      SET ${setString}
      WHERE id = $${values.length}
      RETURNING *;
    `;

    console.log("query to update", query, values)

    return await this.pool.query(query, values);
  }

  async queryInsert(card) {
    const client = await this.pool.connect();
    console.log('inserting card', card)
    try {
      await client.query('BEGIN');

      const cardQuery = `
        INSERT INTO cards (name, type, hp)
        VALUES ($1, $2, $3)
        RETURNING *;
      `;
      const cardResult = await client.query(cardQuery, [card.name, card.type, card.hp]);
      const insertedCard = cardResult.rows[0];

      if (card.moves && Array.isArray(card.moves) && card.moves.length > 0) {
        const moveQuery = `
          INSERT INTO moves (card_id, name, damage)
          VALUES ($1, $2, $3)
          RETURNING *;
        `;

        for (const move of card.moves) {
          await client.query(moveQuery, [insertedCard.id, move.name, move.damage]);
        }
      }

      await client.query('COMMIT');
      return insertedCard;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async queryDelete(pkIdentifier) {
    const query = `DELETE FROM cards WHERE id = $1;`;
    return await this.pool.query(query, [pkIdentifier.id]);
  }

  async queryGet(pkIdentifier) {
    console.log('using ', pkIdentifier, 'to get the card', pkIdentifier.id)
    const query = `SELECT 
      c.id,
      c.name AS card_name,
      c.type,
      c.hp,
      m.card_id AS move_id,
      m.name AS move_name,
      m.damage 
    FROM cards c LEFT JOIN moves m ON c.id = m.card_id WHERE c.id = $1;`;
    return await this.pool.query(query, [pkIdentifier.id]);
  }

  async queryGetAll() {
    const query = `SELECT
      c.id,
      c.name AS card_name,
      c.type,
      c.hp,
      m.card_id AS move_id,
      m.name AS move_name,
      m.damage
      FROM cards c
      LEFT JOIN moves m ON m.card_id = c.id;`;
    return await this.pool.query(query);
  }
}

/**
 * ------------------------------
 * Move Adapters
 * ------------------------------
 */

class MoveRepository extends IMoveRepository {
  async queryUpdate(item) {
    const { id, updateInfo } = item;
    const keys = Object.keys(updateInfo);

    if (keys.length === 0) throw new Error('Nothing to update!');

    const setString = keys.map((key, index) => `${key} = $${index + 1}`).join(', ');
    const values = keys.map(key => updateInfo[key]);
    values.push(id);

    const query = `
      UPDATE moves
      SET ${setString}
      WHERE id = $${values.length}
      RETURNING *;
    `;

    return this.pool.query(query, values);
  }

  async queryInsert(item) {
    const query = `
      INSERT INTO moves (name, damage)
      VALUES ($1, $2)
      RETURNING *;
    `;
    return await this.pool.query(query, [item.name, item.damage]);
  }

  async queryDelete(pkIdentifier) {
    const query = `DELETE FROM moves WHERE id = $1 and id = $2;`;
    return await this.pool.query(query, [pkIdentifier.id, pkIdentifier.name]);
  }

  async queryGet(pkIdentifier) {
    const query = `SELECT * FROM moves WHERE id = $1 AND name = $2;`;
    return await this.pool.query(query, [pkIdentifier.id, pkIdentifier.name]);
  }

  async queryGetAll() {
    const query = `SELECT * FROM moves`;
    return await this.pool.query(query);
  }
}

/**
 * ------------------------------
 * Concrete PostgreSQL Registry
 * ------------------------------
 */

class PostGresqlRepositoryRegistry {
  constructor() {
    this.registry = {};
  }

  register(name, repositorySupplier) {
    this.registry[name] = repositorySupplier;
  }

  execute(name) {
    if (typeof name !== 'string') throw new Error('name must be string!');
    if (!(name in this.registry)) throw new Error('Repository is not registered!');

    const repositorySupplier = this.registry[name];
    return repositorySupplier();
  }
}

const postGresqlRepositoryRegistry = new PostGresqlRepositoryRegistry();

postGresqlRepositoryRegistry.register('card', () => new CardRepository(pool));
postGresqlRepositoryRegistry.register('move', () => new MoveRepository(pool));

export default {
  postGresqlRepositoryRegistry,
  PostGresqlRepositoryRegistry,
  MoveRepository,
  CardRepository,
};
