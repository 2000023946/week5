// adapters/inbound/ActionHandler.js
import Handler from '../ports/inbound.js'
const  { IActionHandler } = Handler

class ActionHandler extends IActionHandler {
  constructor({ useCase=null, RequestObjectClass }) {
    super();
    if (!RequestObjectClass) throw new Error("RequestObject class is required");
    this.RequestObjectClass = RequestObjectClass;
    this.useCase = useCase
  }

  async handle(req, res, next) {
    if (!this.useCase) throw new Error("use case must be given to the action handler")
    try {
      const reqObject = new this.RequestObjectClass(req.body);
      console.log('handliing with data', reqObject)
      const result = await this.useCase.execute(reqObject);
      return res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  }

  setUseCase(useCase) {
    if (this.useCase) return;
    if (!useCase) throw new Error("cannto accept null use case!")
    this.useCase = useCase
  }

}

export default { ActionHandler };
