// Libs
import {Router} from "express";

// Controllers
import {ChatBotController} from "./chatbot.controller";

// Middlewares
import {CreateValidationMiddleware} from "../../middlewares/validation.middleware";

// Validators
import {SendPromptValidator} from "./validators/send-prompt.validator";

export class ChatBotRouter {
  public router: Router;

  constructor(private readonly chatBotController: ChatBotController) {
    this.router = Router();
    this.routes();
  }

  private routes(): void {
    this.router.post(
      "/send",
      CreateValidationMiddleware(SendPromptValidator.validate),
      async (req, res) => await this.chatBotController.send(req, res)
    );
  }
}
