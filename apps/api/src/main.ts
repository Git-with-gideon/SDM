import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { ValidationPipe, Logger } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger("Bootstrap");

  // Global API prefix so routes live under /api (matches the web client).
  app.setGlobalPrefix("api");

  const defaultOrigins = [
    "http://localhost:3000",
    "https://sdm-web-chi.vercel.app",
    "https://sdm-clhf.onrender.com"
  ];
  const origins = process.env.WEB_ORIGIN
    ? process.env.WEB_ORIGIN.split(",")
    : defaultOrigins;

  app.enableCors({
    origin: origins,
    credentials: true,
  });

  // Validate + strip incoming DTOs.
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true, forbidNonWhitelisted: true }),
  );

  // Swagger / OpenAPI docs at /api/docs
  const config = new DocumentBuilder()
    .setTitle("Nani DNS API")
    .setDescription("Multi-tenant DNS hosting and management API (PowerDNS-backed).")
    .setVersion("0.1.0")
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("api/docs", app, document);

  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
  logger.log(`SDM API listening on http://localhost:${port}/api`);
  logger.log(`Swagger docs at http://localhost:${port}/api/docs`);
}

bootstrap();
