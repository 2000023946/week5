/**
 * These are INBOUND PORTS for read/delete operations.
 */

class UseCase {
    /**
     * @param {Repository} repository - We inject the REPOSITORY (an outbound port).
     */
    constructor(repository) {
        this.repository = repository;
    }
}

class ManagerUseCase extends UseCase{
    constructor(repository, manager) {
        super(repository)
        this.manager = manager
    }
}

class ViewItemUseCase extends UseCase{
    execute(data) {
        throw new Error("Method 'execute()' must be implemented!");
    }
}

class ListAllItemsUseCase extends UseCase{
    execute() {
        throw new Error("Method 'execute()' must be implemented!");
    }
}

class DeleteItemUseCase extends UseCase{
    execute(data) {
        throw new Error("Method 'execute()' must be implemented!");
    }
}

/**
 * This is an INBOUND PORT.
 * It defines the contract for the "Update Item" feature.
 */
class UpdateItemUseCase extends ManagerUseCase{
    /**
     * Executes the use case.
     * @param {string} itemId - The ID of the item to update.
     * @param {object} updateItemDto - The new data for the item.
     * @returns {Promise<object>} A DTO of the updated item.
     */
    execute(data) {
        throw new Error("Method 'execute()' must be implemented!");
    }
}

/**
 * This is an INBOUND PORT.
 * It defines the contract for the "Create Item" feature.
 */
class CreateItemUseCase extends ManagerUseCase{
    /**
     * Executes the use case.
     * @param {object} createItemDto - The data needed to create the item.
     * @returns {Promise<object>} A DTO of the newly created item.
     */
    execute(data) {
        throw new Error("Method 'execute()' must be implemented!");
    }
}



export default {
    ViewItemUseCase,
    ListAllItemsUseCase,
    DeleteItemUseCase,
    UpdateItemUseCase,
    CreateItemUseCase,
    ManagerUseCase
};
