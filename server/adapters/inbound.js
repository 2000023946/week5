// adapters/inbound/CardController.js
import Controller from "../ports/inbound.js"
const  { ICardController, IMoveController } =  Controller


class CardController extends ICardController {
    constructor({ createHandler, getHandler, updateHandler, deleteHandler , getAllHandler} ) {
        super({ createHandler, getHandler, updateHandler, deleteHandler })
        this.getAllHandler = getAllHandler
    }

    async getAll(req, res, next) {
        console.log(req, 'getting all the cards')
        return await this.getAllHandler.handle(req, res, next)
    }

    async get(req, res, next) {
        console.log('Calling the get', req.params, 'param to get singles')
        return await this.getHandler.handle({'body':{'id': parseInt(req.params['id'])}}, res, next)
    }

    async update(req, res, next) {
        const {id, ...updateInfo} = req.body
        const newReq = {'body':{}}

        newReq.body['id'] = parseInt(req.params['id'])
        newReq.body['updateInfo'] = updateInfo
        console.log('calling the updated', 'updating the data', newReq.body)
        return await this.updateHandler.handle(newReq, res, next)
    }

    async delete(req, res, next) {
        return await this.deleteHandler.handle({'body':{'id': parseInt(req.params['id'])}}, res, next)
    }

}

class MoveController extends IMoveController {

}

export default { CardController, MoveController };
