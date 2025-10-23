import { jest } from '@jest/globals';

// 1. MOCK THE MODULE *BEFORE* IT IS IMPORTED
// We are mocking the 'default' export because you use "import Utils from..."
jest.mock('../app/utils.js', () => ({
  mapRowsToCards: jest.fn(),
}));
// 2. NOW, IMPORT EVERYTHING ELSE
import UseCase from '../app/app.js';
const {
  CreateCardUseCase,
  CreateMoveUseCase,
  ListAllCardsUseCase,
  ViewCardUseCase,
  DeleteCardUseCase,
  UpdateCardUseCase
} = UseCase;

import * as Utils from '../app/utils.js';


// ... REST OF YOUR 'describe' BLOCKS ...
describe('CreateCardUseCase', () => {
  let useCase;
  let mockManager;
  let mockRepository;

  beforeEach(() => {
    mockManager = { create: jest.fn() };
    mockRepository = { save: jest.fn() };
    useCase = new CreateCardUseCase();
    useCase.manager = mockManager;
    useCase.repository = mockRepository;
  });

  test('should create and save a card', async () => {
    const dto = { title: 'Pikachu', description: 'Electric mouse', moves: [{ name: 'Thunderbolt', power: 90 }] };
    const card = { id: 1, ...dto };
    mockManager.create.mockReturnValue(card);

    const result = await useCase.execute(dto);

    expect(mockManager.create).toHaveBeenCalledWith(dto);
    expect(mockRepository.save).toHaveBeenCalledWith(card);
    expect(result).toBe(card);
  });
});

describe('CreateMoveUseCase', () => {
  let useCase;
  let mockManager;
  let mockMoveRepository;

  beforeEach(() => {
    mockManager = { create: jest.fn() };
    mockMoveRepository = { save: jest.fn() };
    useCase = new CreateMoveUseCase();
    useCase.manager = mockManager;
    useCase.moveRepository = mockMoveRepository;
  });

  test('should create and save a move', async () => {
    const moveDto = { name: 'Quick Attack', power: 40 };
    const move = { id: 1, ...moveDto };
    mockManager.create.mockReturnValue(move);

    const result = await useCase.execute(moveDto);

    expect(mockManager.create).toHaveBeenCalledWith(moveDto);
    expect(mockMoveRepository.save).toHaveBeenCalledWith(move);
    expect(result).toBe(move);
  });
});




describe('DeleteCardUseCase', () => {
  let useCase;
  let mockRepository;

  beforeEach(() => {
    mockRepository = { deleteById: jest.fn() };
    useCase = new DeleteCardUseCase();
    useCase.repository = mockRepository;
  });

  test('should call deleteById on repository', async () => {
    const pk = { id: 1 };
    mockRepository.deleteById.mockResolvedValue(true);

    const result = await useCase.execute(pk);

    expect(mockRepository.deleteById).toHaveBeenCalledWith(pk);
    expect(result).toBe(true);
  });
});

describe('UpdateCardUseCase', () => {
  let useCase;
  let mockManager;
  let mockCardRepository;

  beforeEach(() => {
    mockManager = { createDummy: jest.fn() };
    mockCardRepository = { save: jest.fn() };
    useCase = new UpdateCardUseCase();
    useCase.manager = mockManager;
    useCase.cardRepository = mockCardRepository;
  });

  test('should create dummy card and save update', async () => {
    const updateData = { updateInfo: { name: 'Raichu' }, cardIdentifier: { id: 1 } };
    const dummy = { name: 'Raichu' };
    mockManager.createDummy.mockReturnValue(dummy);

    const result = await useCase.execute(updateData);

    expect(mockManager.createDummy).toHaveBeenCalledWith(updateData.updateInfo);
    expect(mockCardRepository.save).toHaveBeenCalledWith(updateData);
    expect(result).toBe(dummy);
  });
});
