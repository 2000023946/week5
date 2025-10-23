import { jest } from '@jest/globals';

import Domain from "../domain/domain.js"; // adjust paths
import Factory from "../domain/factory.js";
const { Card, Move } = Domain// adjust paths
const { CardFactory, MoveFactory, CardMoveFactory, DomainFactoryRegistry, domainFactoryRegistry } = Factory

describe("Domain: Move", () => {
  test("should create a valid Move", () => {
    const move = new Move();
    move.setName("Thunderbolt").setDamage(100);

    expect(move.name).toBe("Thunderbolt");
    expect(move.damage).toBe(100);
  });

  test("should throw for invalid name type", () => {
    const move = new Move();
    expect(() => move.setName(123)).toThrow("name must be string!");
  });

  test("should throw for invalid damage", () => {
    const move = new Move();
    expect(() => move.setDamage(500)).toThrow("damage must be between 0-150!");
  });
});

describe("Domain: Card", () => {
  test("should create a valid Card", () => {
    const card = new Card();
    card.setName("Pikachu").setType("Electric").setHP(100);

    expect(card.name).toBe("Pikachu");
    expect(card.type).toBe("Electric");
    expect(card.hp).toBe(100);
  });

  test("should throw when adding too many moves", () => {
    const card = new Card();
    const move = new Move().setName("A").setDamage(20);
    card.setMoves([move, move, move]);

    expect(() => card.addMove(move)).toThrow("moves must be length of 3");
  });

  test("should set valid moves", () => {
    const move1 = new Move().setName("Thunderbolt").setDamage(50);
    const move2 = new Move().setName("Quick Attack").setDamage(20);
    const card = new Card().setName("Pikachu").setType("Electric").setHP(100);
    card.setMoves([move1, move2]);

    expect(card.moves.length).toBe(2);
    expect(card.moves[0]).toBeInstanceOf(Move);
  });

  test("should throw when moves is not array", () => {
    const card = new Card();
    expect(() => card.setMoves("notArray")).toThrow("moves must be list!");
  });
});

describe("Factories", () => {
  const moveFactory = new MoveFactory();
  const cardFactory = new CardFactory();
  const cardMoveFactory = new CardMoveFactory(cardFactory, moveFactory);

  test("MoveFactory should create a Move", () => {
    const move = moveFactory.create({ id: 1, name: "Punch", damage: 50 });
    expect(move).toBeInstanceOf(Move);
    expect(move.name).toBe("Punch");
    expect(move.damage).toBe(50);
  });

    test("CardFactory should throw if moves are empty", () => {
        const cardFactory = new CardFactory();
        expect(() => {
            cardFactory.create({ name: "Charmander", type: "Fire", hp: 120, moves: [] });
        }).toThrow("moves cannot be empty!");
    });

  test("CardMoveFactory should create a Card with Moves", () => {
    const card = cardMoveFactory.create({
      id: 1,
      name: "Squirtle",
      type: "Water",
      hp: 90,
      moves: [
        { id: 1, name: "Water Gun", damage: 40 },
        { id: 2, name: "Tackle", damage: 20 },
      ],
    });

    expect(card).toBeInstanceOf(Card);
    expect(card.moves.length).toBe(2);
    expect(card.moves[0]).toBeInstanceOf(Move);
  });
});

describe("DomainFactoryRegistry", () => {
  test("should register and create factories", () => {
    const registry = new DomainFactoryRegistry();
    registry.register("card", () => new CardFactory());
    registry.register("move", () => new MoveFactory());


    const move = registry.create("move", {
      id: 1,
      name: "Tackle",
      damage: 40,
    });
    expect(move).toBeInstanceOf(Move);
  });

  test("should throw for unregistered factory", () => {
    const registry = new DomainFactoryRegistry();
    expect(() => registry.create("unknown", {})).toThrow("Factory 'unknown' not found");
  });

  test("global registry should work", () => {
    const card = domainFactoryRegistry.create("cardmove", {
      id: 99,
      name: "Mewtwo",
      type: "Psychic",
      hp: 200,
      moves: [{ id: 1, name: "Psychic", damage: 100 }],
    });

    expect(card).toBeInstanceOf(Card);
    expect(card.moves[0]).toBeInstanceOf(Move);
  });
});
