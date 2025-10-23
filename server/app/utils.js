import Manager from  "../domain/factory.js"
const { domainFactoryRegistry } = Manager
function mapRowsToCards(rows) {
    const cardsMap = new Map();
    console.log('result of the sql', rows)
    for (const row of rows) {
        let card = cardsMap.get(row.id);
        const cardmoveManager = domainFactoryRegistry.create('cardmove')
        if (!card) {
            card = cardmoveManager.create({
                name: row.card_name,
                hp: row.hp,
                type: row.type,
                moves: [{
                    name: row.move_name,
                    damage: row.damage
                }]
            })
        } else {
            const moveManager = domainFactoryRegistry.create('move')
            const move = moveManager.create({
                name: row.move_name,
                damage: row.damage
            })
            card.addMove(move)
        }
        card.id = row.id
        cardsMap.set(row.id, card)
    }
    console.log('fetching all dat filtered', Array.from(cardsMap.values()))
    return Array.from(cardsMap.values());
}

export default {
    mapRowsToCards
}