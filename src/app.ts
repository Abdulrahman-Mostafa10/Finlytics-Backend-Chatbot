// Libs
import express, {Application} from "express";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";
import path from "path";
import cookieParser from "cookie-parser";
import morgan from "morgan";

// Config Settings
import {config, getInfrastructureConfig} from "./config/";

// App Initialization
const app: Application = express();

// Infrastructure Configuration
const infrastructureConfig = getInfrastructureConfig();

// Main Middlewares
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());

// Swagger Setup
const swaggerDocument = YAML.load(
  path.join(__dirname, "../public/swagger.yaml")
);

// App Middlewares
app.use(
  "/v1/chatbot/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);

app.get("/", (_, res) => {
  res.send("Server is running!");
});

app.use("/v1/chatbot", infrastructureConfig.chatBotRouter.router);

// Server Activation
app.listen(Number(config.server.port));
