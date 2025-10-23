/**
 * This is the OUTBOUND PORT.
 * It defines the contract for any persistence adapter that wants to store and retrieve items.
 * Your application's use cases will depend on this INTERFACE, not on a specific database.
 */
class IPKIdentifier {

}

class IRepository {
    constructor(pool) {
        this.pool = pool;
    }

    /**
     * Saves a new or updated item.
     * @param {Item} item - The domain entity to save.
     * @returns {Promise<Item>} The saved item, possibly with a generated ID.
     */
    async save(item) {
        throw new Error("Method 'save()' must be implemented by an adapter.");
    }

    /**
     * Finds a single item by its unique ID.
     * @param {string} itemId
     * @returns {Promise<Item|null>} The found item or null if not found.
     */
    async getById(pkIdentifier) {
        throw new Error("Method 'getById()' must be implemented by an adapter.");
    }

    /**
     * Retrieves all items.
     * @returns {Promise<Item[]>} A list of all items.
     */
    async getAll() {
        throw new Error("Method 'getAll()' must be implemented by an adapter.");
    }

    /**
     * Deletes an item by its unique ID.
     * @param {string} itemId
     * @returns {Promise<void>}
     */
    async deleteById(pkIdentifier) {
        throw new Error("Method 'deleteById()' must be implemented by an adapter.");
    }
}
class IGeneralRepository extends IRepository{
  async save(item) {
    try {
      if (item.id) {
        const result = await this.queryUpdate(item);
        return result;
      } else {
        const result = await this.queryInsert(item);
        console.log('creation results', result)
        return result;
      }
    } catch (err) {
      console.error("Error saving item:", err);
      throw new Error("Database error while saving item");
    }
  }

  async queryUpdate(item) {
    throw new Error("query must be implmeented")
  }

  async queryInsert(item) {
    throw new Error("query must be implmeented")
  }

  async deleteById(pkIdentifier) {
    try {
      return await this.queryDelete(pkIdentifier);
    } catch (err) {
      console.error("Error deleting item:", err);
      throw new Error("Database error while deleting item");
    }
  }

  async queryDelete(pkIdentifier) {
    throw new Error("method must be implemented!")
  }

  async getById(pkIdentifier) {
    try {
      const result = await this.queryGet(pkIdentifier);
      return result.rows
    } catch (err) {
      console.error("Error getting item by ID:", err);
      throw new Error("Database error while retrieving item");
    }
  }
  async queryGet(pkIdentifier) {
    throw new Error("Method must be implemented!");
  }

  async getAll() {
    try {
      const result = await this.queryGetAll();
      console.log('result for all', result)
      return result.rows;
    } catch (err) {
      console.error("Error getting all items:", err);
      throw new Error("Database error while retrieving all items");
    }
  }
  async queryGetAll() {
    throw new Error("Method must be implemented!");
  }
}




class ICardRepository extends IGeneralRepository {

}


class IMoveRepository extends IGeneralRepository {

}





export default { IRepository, ICardRepository, IMoveRepository, IPKIdentifier };
