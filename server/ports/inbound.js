/* 
each controller does crud or an object 
and then each action needs a use case an a request  object
*/

class IRequestObject {

}

class ICRUDController {
    
    async create(req, res, next) {
        throw new Error("create() must be implemented");
    }

    async get(req, res, next) {
        throw new Error("get() must be implemented");
    }

    async update(req, res, next) {
        throw new Error("update() must be implemented");
    }

    async delete(req, res, next) {
        throw new Error("delete() must be implemented");
    }
}

class CRUDController extends ICRUDController {
  constructor({ createHandler, getHandler, updateHandler, deleteHandler }) {
    super();
    this.createHandler = createHandler;
    this.getHandler = getHandler;
    this.updateHandler = updateHandler;
    this.deleteHandler = deleteHandler;
  }


  async create(req, res, next) {
    return await this.createHandler.handle(req, res, next);
  }

  async get(req, res, next) {
    console.log(req.params)
    return await this.getHandler.handle(req, res, next);
  }

  async update(req, res, next) {
    return await this.updateHandler.handle(req, res, next);
  }

  async delete(req, res, next) {
    return await this.deleteHandler.handle(req, res, next);
  }
}

class ICardController extends CRUDController {
  async getAll(req, res, next) {
    throw new Error("must be imlmented!")
  }
}

class IMoveController extends CRUDController {}




class IActionHandler {
    async handle(req, res, next) {

    }

}

export default {
  IActionHandler,
  ICardController,
  IMoveController,
  IRequestObject,
  ICRUDController
}

