import dotenv from "dotenv";

dotenv.config();

export const config = {
  env: process.env.NODE_ENV || "development",

  server: {
    port: (process.env.PORT as string) || 3000,
  },

  CHATBOT_SERVICE_URL: process.env.CHATBOT_SERVICE_URL as string,
};
