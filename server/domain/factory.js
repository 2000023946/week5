import Domain from "./domain.js";
const  { Card, Move } = Domain


class DomainFactory {
    create(dataObject) {
        throw new Error("method must be implemented!");
    }
}

class CardFactory extends DomainFactory {
    create({ name, type, hp, moves }) {
        const card = new Card();
        console.log(name, type, hp, moves)
        card.setName(name)
            .setType(type)
            .setHP(hp)
            .setMoves(moves);
        return card;
    }

    createDummy({name, type, hp}) {
        const dummyCard = new Card()
        console.log(name, type, hp, 'values we are aupdates, name, type, hp')
        if (name) dummyCard.setName(name)
        if (type) dummyCard.setType(type)
        if (hp) dummyCard.setHP(hp)
        return dummyCard
    }

}

class MoveFactory extends DomainFactory {
    create({ name, damage }) {
        const move = new Move();
        move.setName(name)
            .setDamage(damage);
        return move;
    }

}

class CardMoveFactory extends DomainFactory {
    constructor(cardFactory, moveFactory) {
        super()
        this.cardFactory = cardFactory
        this.moveFactory = moveFactory
    }

    create({ name, type, hp, moves }) {
        const movesObjects = this.createMoves(moves)
        const cardObject = this.createCard({ name, type, hp, moves: movesObjects })
        return cardObject
    }

    createCard({ name, type, hp, moves }) {
        return this.cardFactory.create({ name, type, hp, moves })
    }

    createMoves(moves) {
        const movesList = []
        moves.forEach(({damage, name}) => {
            movesList.push(this.moveFactory.create({damage, name}))
        });
        return movesList
    }
} 

class DomainFactoryRegistry {
    constructor() {
        this.registry = {};
    }

    register(name, factorySupplier) {
        if (typeof name !== "string") throw new Error("name must be string!");
        if (typeof factorySupplier !== "function") throw new Error("factorySupplier must be callable supplier");
        this.registry[name] = factorySupplier;
    }

    create(name) {
        if (typeof name !== "string") throw new Error("name must be string!");
        if (!(name  in this.registry)) throw new Error("Factory 'unknown' not found")
        return this.registry[name]();
    }

    getFactory(name) {
        if (!(name in this.registry)) throw new Error("name not in the registry!")
        return this.registry[name]()
    }
}

const domainFactoryRegistry = new DomainFactoryRegistry();

domainFactoryRegistry.register("card", () => new CardFactory());
domainFactoryRegistry.register("move", () => new MoveFactory());
domainFactoryRegistry.register("cardmove", () => new CardMoveFactory(new CardFactory(), new MoveFactory()))

export default {
    CardFactory,
    MoveFactory,
    DomainFactoryRegistry,
    domainFactoryRegistry,
    CardMoveFactory
};
