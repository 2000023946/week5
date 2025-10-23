// adapters/inbound/requests/CardRequests.js
import RequestObject from "../ports/inbound.js"
const { IRequestObject } = RequestObject



class CreateCardRequestObject extends IRequestObject {
  constructor({ name, hp, type, moves }) {
    super();
    console.log(name, 'name', hp, 'hp', 'type', type, 'moves', moves)
    if (!name || !hp || !type || !moves) {
      throw new Error("name, hp, and type are required");
    }
    this.name = name;
    this.hp = hp;
    this.type = type;
    this.moves = moves
  }
}

class UpdateCardRequestObject extends IRequestObject {
  constructor({ id, updateInfo }) {
    super();
    if (!id || !updateInfo) throw new Error("card identifier and update info required")
      console.log(id, updateInfo, 'update req ob')
    this.id = id;
    this.updateInfo = updateInfo;
  }
}

class DeleteCardRequestObject extends IRequestObject {
  constructor({ id }) {
    super();
    if (!id) throw new Error("card identifier required")
    this.id = id;
  }
}

class GetCardRequestObject extends IRequestObject {
  constructor({ id }) {
    super();
    console.log(id, 'cardId')
    if (!id) throw new Error("card identifier required")
    this.id = id;
  }
}


class CreateMoveRequestObject extends IRequestObject {
  constructor({ name, damage, cardIdentifier }) {
    super();
    if (!name || damage == null || !cardIdentifier) {
      throw new Error("name, damage, and cardIdentifier are required");
    }
    this.name = name;
    this.damage = damage;
    this.cardIdentifier = cardIdentifier; // link move to a card
  }
}

class UpdateMoveRequestObject extends IRequestObject {
  constructor({ identifier, updateInfo }) {
    super();
    if (!identifier || !updateInfo) {
      throw new Error("moveIdentifier and updateInfo are required");
    }
    this.identifier = identifier;
    this.updateInfo = updateInfo;
  }
}

class DeleteMoveRequestObject extends IRequestObject {
  constructor({ id, name }) {
    super();
    if (!id || !name) {
      throw new Error("moveIdentifier is required");
    }
    this.id = id;
    this.name = name
  }
}

class GetMoveRequestObject extends IRequestObject {
  constructor({ id, name }) {
    super();
    if (!id || !name) {
      throw new Error("moveIdentifier is required");
    }
    this.id = id;
    this.name = name
  }
}

class DefaultRequestObject extends IRequestObject {

}

export default {
  CreateCardRequestObject,
  UpdateCardRequestObject,
  DeleteCardRequestObject,
  GetCardRequestObject,
  CreateMoveRequestObject,
  UpdateMoveRequestObject,
  DeleteMoveRequestObject,
  GetMoveRequestObject,
  DefaultRequestObject
};
