import { jest } from '@jest/globals';


import RequestObject from "../adapters/request.js";
import ControllerFactory from "../adapters/configuration.js";

const { CreateCardRequestObject, UpdateCardRequestObject, DeleteCardRequestObject, GetCardRequestObject, CreateMoveRequestObject, UpdateMoveRequestObject, DeleteMoveRequestObject, GetMoveRequestObject } = RequestObject

const { CardControllerFactory, MoveControllerFactory, controllerManager } = ControllerFactory

describe("Request Objects", () => {
  test("CreateCardRequestObject should throw if missing fields", () => {
    expect(() => new CreateCardRequestObject({})).toThrow("name, hp, and type are required");
  });

  test("UpdateCardRequestObject should throw if missing fields", () => {
    expect(() => new UpdateCardRequestObject({})).toThrow("card identifier and update info required");
  });

  test("DeleteCardRequestObject should throw if missing cardIdentifier", () => {
    expect(() => new DeleteCardRequestObject({})).toThrow("card identifier required");
  });

  test("GetCardRequestObject should throw if missing cardIdentifier", () => {
    expect(() => new GetCardRequestObject({})).toThrow("card identifier required");
  });

  test("CreateMoveRequestObject should throw if missing fields", () => {
    expect(() => new CreateMoveRequestObject({})).toThrow("name, damage, and cardIdentifier are required");
  });

  test("UpdateMoveRequestObject should throw if missing fields", () => {
    expect(() => new UpdateMoveRequestObject({})).toThrow("moveIdentifier and updateInfo are required");
  });

  test("DeleteMoveRequestObject should throw if missing moveIdentifier", () => {
    expect(() => new DeleteMoveRequestObject({})).toThrow("moveIdentifier is required");
  });

  test("GetMoveRequestObject should throw if missing moveIdentifier", () => {
    expect(() => new GetMoveRequestObject({})).toThrow("moveIdentifier is required");
  });
});

describe("Controller Factories", () => {
  test("CardControllerFactory should create a controller with handlers", () => {
    const factory = new CardControllerFactory();
    const controller = factory.create();
    expect(controller).toHaveProperty("createHandler");
    expect(controller).toHaveProperty("getHandler");
    expect(controller).toHaveProperty("updateHandler");
    expect(controller).toHaveProperty("deleteHandler");
  });

  test("MoveControllerFactory should create a controller with handlers", () => {
    const factory = new MoveControllerFactory();
    const controller = factory.create();
    expect(controller).toHaveProperty("createHandler");
    expect(controller).toHaveProperty("getHandler");
    expect(controller).toHaveProperty("updateHandler");
    expect(controller).toHaveProperty("deleteHandler");
  });
});

describe("ControllerManager", () => {
  test("should retrieve registered controllers", () => {
    const cardController = controllerManager.getController("card");
    expect(cardController).toHaveProperty("createHandler");
    
    const moveController = controllerManager.getController("move");
    expect(moveController).toHaveProperty("createHandler");
  });

  test("should throw if controller not registered", () => {
    expect(() => controllerManager.getController("unknown")).toThrow();
  });
});
