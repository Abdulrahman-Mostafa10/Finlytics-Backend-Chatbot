// // Router
import {ChatBotRouter} from "../modules/chatbot/chatbot.route";

// Controllers
import {ChatBotController} from "../modules/chatbot/chatbot.controller";

// Usecases
import {SendPromptUsecase} from "../modules/chatbot/usecases/send-prompt.usecase";

// Services
import {PingChatbotService} from "../modules/chatbot/services/ping-chatbot.service";

// Environment Config
import {config} from "./config";

export interface InfrastructureConfig {
  chatBotRouter: ChatBotRouter;
}

export class InfrastructureConfigBuilder {
  private static instance: InfrastructureConfigBuilder;

  private constructor() {}

  static getInstance(): InfrastructureConfigBuilder {
    if (!InfrastructureConfigBuilder.instance) {
      InfrastructureConfigBuilder.instance = new InfrastructureConfigBuilder();
    }
    return InfrastructureConfigBuilder.instance;
  }

  build(): InfrastructureConfig {
    // Initialize Services
    const pingChatbotService = new PingChatbotService(
      config.CHATBOT_SERVICE_URL
    );

    // Initialize Usecases
    const sendPromptUsecase = new SendPromptUsecase(
      config.CHATBOT_SERVICE_URL,
      pingChatbotService
    );

    // Initialize Controllers
    const chatBotController = new ChatBotController(sendPromptUsecase);

    // Initialize Routers
    const chatBotRouter = new ChatBotRouter(chatBotController);

    return {
      chatBotRouter,
    };
  }
}

// Get Infrastructure Configuration
export const getInfrastructureConfig = (): InfrastructureConfig => {
  return InfrastructureConfigBuilder.getInstance().build();
};
