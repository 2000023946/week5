// Default-exported modules
import Inbound from './inbound.js';
import Handler from './handler.js';
import RequestObjects from './request.js';

const { CardController, MoveController } = Inbound;
const { ActionHandler } = Handler;

const {
  CreateCardRequestObject,
  UpdateCardRequestObject,
  DeleteCardRequestObject,
  GetCardRequestObject,
  DefaultRequestObject,
  CreateMoveRequestObject,
  UpdateMoveRequestObject,
  DeleteMoveRequestObject,
  GetMoveRequestObject,
} = RequestObjects;

class IControllerFactory {
  create() {
    throw new Error('must be implemented!');
  }
}

class CardControllerFactory extends IControllerFactory {
  create() {
    const createHandler = new ActionHandler({ RequestObjectClass: CreateCardRequestObject });
    const getHandler = new ActionHandler({ RequestObjectClass: GetCardRequestObject });
    const updateHandler = new ActionHandler({ RequestObjectClass: UpdateCardRequestObject });
    const deleteHandler = new ActionHandler({ RequestObjectClass: DeleteCardRequestObject });
    const getAllHandler = new ActionHandler({ RequestObjectClass: DefaultRequestObject });

    return new CardController({
      createHandler,
      getHandler,
      updateHandler,
      deleteHandler,
      getAllHandler,
    });
  }
}

class MoveControllerFactory extends IControllerFactory {
  create() {
    const createHandler = new ActionHandler({ RequestObjectClass: CreateMoveRequestObject });
    const getHandler = new ActionHandler({ RequestObjectClass: GetMoveRequestObject });
    const updateHandler = new ActionHandler({ RequestObjectClass: UpdateMoveRequestObject });
    const deleteHandler = new ActionHandler({ RequestObjectClass: DeleteMoveRequestObject });

    return new MoveController({
      createHandler,
      getHandler,
      updateHandler,
      deleteHandler,
    });
  }
}

class ControllerManager {
  constructor() {
    this.registry = {};
  }

  register(name, controllerSupplier) {
    this.registry[name] = controllerSupplier;
  }

  getController(name) {
    const controllerFactory = this.registry[name]();
    return controllerFactory.create();
  }
}

const controllerManager = new ControllerManager();

controllerManager.register('card', () => new CardControllerFactory());
controllerManager.register('move', () => new MoveControllerFactory());

export default {
  controllerManager,
  MoveControllerFactory,
  CardControllerFactory,
};
