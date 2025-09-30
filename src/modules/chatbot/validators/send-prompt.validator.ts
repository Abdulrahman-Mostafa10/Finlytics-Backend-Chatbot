// Libs
import Joi from "joi";

// Errors
import {ErrorResponse} from "../../../common/responses/error-response";

// Enums
import {ChatBotErrorCodes} from "../../../common/enums/errors";

// Schemas
const sendPromptSchema = Joi.object({
  prompt: Joi.string().min(1).max(10000).required().messages({
    "string.base": `"data" should be a type of 'text'`,
    "string.empty": `"data" cannot be an empty field`,
    "string.min": `"data" should have a minimum length of {#limit}`,
    "string.max": `"data" should have a maximum length of {#limit}`,
    "any.required": `"data" is a required field`,
  }),
});

type SendPromptUseCaseInput = {
  prompt: string;
};

export class SendPromptValidator {
  constructor() {}

  static validate(data: SendPromptUseCaseInput): void {
    const {error} = sendPromptSchema.validate(data, {abortEarly: true});

    if (error) {
      const errorMessage = error.details
        .map((detail) => detail.message)
        .join(", ");

      throw new ErrorResponse(
        errorMessage,
        ChatBotErrorCodes.SEND_INVALID_PROMPT
      );
    }
  }
}
