import cookieParser from "cookie-parser";
import cors from "cors";
import express, { Express, Request, Response } from "express";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import { swaggerSpec } from "./config/swagger.js";
import { HTTP_STATUS } from "./constants/httpStatus.js";
import { errorHandler } from "./middlewares/errorHandler.js";
import { globalRateLimiter } from "./middlewares/rateLimiter.js";
import { ApiResponse } from "./utils/ApiResponse.js";
import { httpLogger } from "./utils/logger.js";
import catalogRoutes from "./routes/catalog.routes.js";

export function createApp(): Express {
  const app = express();

  app.set("trust proxy", 1);

  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN.split(",").map((o) => o.trim()),
      credentials: true,
    })
  );

  app.use(
    express.json({
      limit: "2mb",
      verify: (req: Request, _res, buf) => {
        req.rawBody = buf;
      },
    })
  );
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(httpLogger);
  app.use("/api", globalRateLimiter);

  app.get("/health", (_req: Request, res: Response) => {
    ApiResponse.ok(res, "Rassvero API is healthy", {
      status: "UP",
      environment: env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.use("/api/v1", catalogRoutes);

  app.use((req: Request, res: Response) => {
    ApiResponse.error(
      res,
      HTTP_STATUS.NOT_FOUND,
      `Route not found: ${req.method} ${req.originalUrl}`
    );
  });

  app.use(errorHandler);

  return app;
}
