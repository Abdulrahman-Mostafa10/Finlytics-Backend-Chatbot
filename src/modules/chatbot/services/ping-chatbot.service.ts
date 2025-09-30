// Libs
import axios from "axios";

// Errors
import {ErrorResponse} from "../../../common/responses/error-response";

// Enums
import {ChatBotErrorCodes} from "../../../common/enums/errors";

export class PingChatbotService {
  constructor(private readonly chatBotServiceUrl: string) {}

  async ping(): Promise<boolean> {
    console.log("Pinging chatbot service..., el service url: ", this.chatBotServiceUrl);
    const result = await axios.get(`${this.chatBotServiceUrl}/ping`);

    if (!result) {
      console.error("No response from pinging chatbot service");
      throw new ErrorResponse(
        "No response from pinging chatbot service",
        ChatBotErrorCodes.SEND_PING_NO_RESPONSE_ERROR
      );
    }

    return true;
  }
}
