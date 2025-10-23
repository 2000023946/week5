
class Move  {
    static MAX_DAMAGE = 150;

    constructor({ damage, name } = {}) {
        this.damage = damage;
        this.name = name;
    }

    setDamage(damage) {
        // Convert to integer if possible
        const parsedDamage = parseInt(damage, 10);

        // Check if parsing succeeded and it's a valid number
        if (isNaN(parsedDamage)) throw new Error("damage must be an integer!");

        // Validate the range
        if (parsedDamage < 0 || parsedDamage > Move.MAX_DAMAGE) 
            throw new Error(`damage must be between 0-${Move.MAX_DAMAGE}!`);

        this.damage = parsedDamage;
        return this;
    }


    setName(name) {
        if (typeof name !== "string") throw new Error("name must be string!");
        this.name = name;
        return this;
    }
}

class Card  {
    static MAX_MOVES = 3;
    static MAX_HP = 200;

    constructor({ name, type, hp } = {}) {
        this.name = name;
        this.type = type;
        this.hp = hp;
        this.moves = [];
    }

    addMove(move) {
        if (!(move instanceof Move)) throw new Error("move must be of Move Type!");
        if (this.moves.length >= Card.MAX_MOVES) throw new Error(`moves must be length of ${Card.MAX_MOVES}`);
        this.moves.push(move);
        return this;
    }

    setName(name) {
        console.log(name, 'name of the card')
        if (typeof name !== "string") throw new Error("name must be string!");
        this.name = name;
        return this;
    }

    setType(type) {
        if (typeof type !== "string") throw new Error("type must be string!");
        this.type = type;
        return this;
    }

    setHP(hp) {
        console.log("seeing validate of ", hp)
        // Convert to integer if possible
        const parsedHP = parseInt(hp);


        // Check if parsing succeeded and it's a valid number
        if (isNaN(parsedHP)) throw new Error("hp must be an integer!");

        // Validate the range
        if (parsedHP < 0 || parsedHP > Card.MAX_HP) 
            throw new Error(`HP must be between 0-${Card.MAX_HP}!`);

        this.hp = parsedHP;
        return this;
    }

    setMoves(moves) {
        if (!Array.isArray(moves)) throw new Error("moves must be list!");
        if (moves.length === 0) throw new Error("moves cannot be empty!");
        if (moves.length > Card.MAX_MOVES) throw new Error(`moves must be length of ${Card.MAX_MOVES}`);
        moves.forEach(move => {
            if (!(move instanceof Move)) throw new Error("move must be of Move Type!");
        });
        this.moves = moves;
        return this;
    }
}

export default {
    Card,
    Move
}