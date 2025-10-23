
// Default-exported modules
import Outbound from './adapters/outbound.js';
import AppUseCases from './app/app.js';
import DomainFactory from './domain/factory.js';
import ControllersConfig from './adapters/configuration.js';

const { postGresqlRepositoryRegistry } = Outbound;
const {
  UpdateMoveUseCase,
  UpdateCardUseCase,
  DeleteMoveUseCase,
  DeleteCardUseCase,
  ViewCardUseCase,
  ListAllCardsUseCase,
  CreateCardUseCase,
  CreateMoveUseCase,
  ViewMoveUseCase,
} = AppUseCases;

const { domainFactoryRegistry } = DomainFactory;
const { controllerManager } = ControllersConfig;


// Repositories
const cardRepo = postGresqlRepositoryRegistry.execute('card');
const moveRepo = postGresqlRepositoryRegistry.execute('move');

// Domain managers
const cardMoveManager = domainFactoryRegistry.getFactory('cardmove');
const cardManager = domainFactoryRegistry.getFactory('card');
const moveManager = domainFactoryRegistry.getFactory('move');

// Controllers
const cardController = controllerManager.getController('card');
const moveController = controllerManager.getController('move');

// Set up Card use cases
cardController.getAllHandler.setUseCase(new ListAllCardsUseCase(cardRepo));
cardController.createHandler.setUseCase(new CreateCardUseCase(cardRepo, cardMoveManager));
cardController.getHandler.setUseCase(new ViewCardUseCase(cardRepo));
cardController.deleteHandler.setUseCase(new DeleteCardUseCase(cardRepo));
cardController.updateHandler.setUseCase(new UpdateCardUseCase(cardRepo, cardManager));

console.log('UpdateHandler RequestObjectClass is:', cardController.updateHandler.RequestObjectClass.name);


// Set up Move use cases
moveController.createHandler.setUseCase(new CreateMoveUseCase(moveRepo, moveManager));
moveController.getHandler.setUseCase(new ViewMoveUseCase(cardRepo));
moveController.deleteHandler.setUseCase(new DeleteMoveUseCase(cardRepo));
moveController.updateHandler.setUseCase(new UpdateCardUseCase(cardRepo, moveManager));


export default {cardController, moveController};
