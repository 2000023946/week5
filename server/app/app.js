import UseCases from './useCases.js';
import Utils from './utils.js';

const { mapRowsToCards } = Utils;

const {
  ViewItemUseCase,
  ListAllItemsUseCase,
  DeleteItemUseCase,
  UpdateItemUseCase,
  CreateItemUseCase,
} = UseCases;

/**
 * Core logic for creating a card and its moves.
 */
class CreateCardUseCase extends CreateItemUseCase {
  async execute(createCardDto) {
    try {
      const card = this.manager.create(createCardDto);
      const cardDB = await this.repository.save(card);
      return card
    } catch (err) {
      console.error('CreateCardUseCase failed:', err);
      throw err;
    }
  }
}

class CreateMoveUseCase extends CreateItemUseCase {
  async execute(moveData) {
    try {
      const move = this.manager.create(moveData);
      await this.moveRepository.save(move);
      return move;
    } catch (err) {
      console.error('CreateMoveUseCase failed:', err);
      throw err;
    }
  }
}

/**
 * Core logic for listing all cards.
 */
class ListAllCardsUseCase extends ListAllItemsUseCase {
  async execute() {
    try {
      const allCardsRawData = await this.repository.getAll();
      console.log('got all the')
      return mapRowsToCards(allCardsRawData);
    } catch (err) {
      console.error('ListAllCardsUseCase failed:', err);
      throw err;
    }
  }
}

class ViewCardUseCase extends ViewItemUseCase {
  async execute(cardViewData) {
    try {
      const cardRawData = await this.repository.getById(cardViewData);
      if (!cardRawData) throw new Error("Card not found");
      return mapRowsToCards(cardRawData)[0];
    } catch (err) {
      console.error('ViewCardUseCase failed:', err);
      throw err;
    }
  }
}

class ViewMoveUseCase extends ViewItemUseCase {
  async execute(moveViewData) {
    try {
      const moveRawData = await this.repository.getById(moveViewData);
      if (!moveRawData) throw new Error("Move not found");
      return this.manager.create(moveRawData);
    } catch (err) {
      console.error('ViewMoveUseCase failed:', err);
      throw err;
    }
  }
}

class DeleteCardUseCase extends DeleteItemUseCase {
  async execute(cardDeleteData) {
    try {
      return await this.repository.deleteById(cardDeleteData);
    } catch (err) {
      console.error('DeleteCardUseCase failed:', err);
      throw err;
    }
  }
}

class DeleteMoveUseCase extends DeleteItemUseCase {
  async execute(moveDeleteData) {
    try {
      return await this.repository.deleteById(moveDeleteData);
    } catch (err) {
      console.error('DeleteMoveUseCase failed:', err);
      throw err;
    }
  }
}

class UpdateCardUseCase extends UpdateItemUseCase {
  async execute(updateCardData) {
    try {
      const { updateInfo, cardIdentifier } = updateCardData;
      const dummyCard = this.manager.createDummy(updateInfo);
      console.log()
      await this.repository.save(updateCardData);
      return dummyCard;
    } catch (err) {
      console.error('UpdateCardUseCase failed:', err);
      throw err;
    }
  }
}

class UpdateMoveUseCase extends UpdateItemUseCase {
  async execute(updateMoveData) {
    try {
      const { updateInfo, moveIdentifier } = updateMoveData;
      const dummyMove = this.manager.createDummy(updateInfo);
      await this.cardRepository.save(updateMoveData);
      return dummyMove;
    } catch (err) {
      console.error('UpdateMoveUseCase failed:', err);
      throw err;
    }
  }
}

export default {
  UpdateMoveUseCase,
  UpdateCardUseCase,
  DeleteMoveUseCase,
  DeleteCardUseCase,
  ViewCardUseCase,
  ListAllCardsUseCase,
  CreateCardUseCase,
  CreateMoveUseCase,
  ViewMoveUseCase
};
