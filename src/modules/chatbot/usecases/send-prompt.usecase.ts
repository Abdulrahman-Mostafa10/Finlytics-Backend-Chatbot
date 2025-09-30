// Libs
import axios from "axios";

// Services
import {PingChatbotService} from "../services/ping-chatbot.service";

// Errors
import {ErrorResponse} from "../../../common/responses/error-response";

// Enums
import {ChatBotErrorCodes} from "../../../common/enums/errors";

type SendPromptUseCaseOutput = {
  response: string;
};

export class SendPromptUsecase {
  constructor(
    private readonly chatBotServiceUrl: string,
    private readonly pingChatbotService: PingChatbotService
  ) {}

  async execute(data: string): Promise<SendPromptUseCaseOutput> {
    console.log("Executing SendPromptUsecase with prompt: ", data);

    await this.pingChatbotService.ping();

    const result = await axios.post(
      `${this.chatBotServiceUrl}/chat`,
      {
        input: data,
      },
      {timeout: 100000}
    );

    // console.log("Result data: ", result.data);

    if (!result.data.ai_resp[0].content) {
      console.error("No response found from chatbot service");
      throw new ErrorResponse(
        "No response found from chatbot service",
        ChatBotErrorCodes.SEND_RESPONSE_NOT_FOUND_ERROR
      );
    }

    if (result.data.error) {
      console.error("Error from chatbot service: ", result.data.error);
      throw new ErrorResponse(
        result.data.error,
        ChatBotErrorCodes.SEND_RESPONSE_CHATBOT_FAILURE_ERROR
      );
    }

    return {response: result.data.ai_resp[0].content.trim()};
  }
}
