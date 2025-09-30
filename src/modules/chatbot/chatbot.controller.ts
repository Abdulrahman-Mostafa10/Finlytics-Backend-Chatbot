// Libs
import {Request, Response} from "express";

// Usecases
import {SendPromptUsecase} from "./usecases/send-prompt.usecase";

export class ChatBotController {
  constructor(private readonly sendPromptUsecase: SendPromptUsecase) {}

  async send(req: Request, res: Response): Promise<void> {
    const {prompt} = req.body;
    console.log("Received prompt: ", prompt);

    try {
      const result = await this.sendPromptUsecase.execute(prompt);
      res.json(result);
    } catch (error) {
      res.status(500).json({error: error.message});
    }
  }
}
