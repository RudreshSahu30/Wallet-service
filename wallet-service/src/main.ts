import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import setupSwagger from './swagger';
import { ExpressAdapter } from '@nestjs/platform-express';
import express, { static as expressStatic } from 'express';

import { ConfigService } from '@nestjs/config';
import { Logger, ValidationPipe } from '@nestjs/common';
import { join } from 'path';
import * as bodyParser from 'body-parser';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, new ExpressAdapter(express), {
    bufferLogs: true,
  });
  app.use(bodyParser.json());

  const config = app.get(ConfigService);
  const logger = new Logger('Wallet Service');
  const host = await config.get('app.http.host');
  const port = await config.get('app.http.port');
  const corsConfig = await config.get('app.cors');

  // Connect gRPC microservice

  // gRPC configuration
  const grpcUrl = await config.get('grpc.url');
  const grpcPackage = await config.get('grpc.servicePackage');

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      url: grpcUrl,
      package: grpcPackage,
      protoPath: join(__dirname, './protos/wallet.proto'),
      loader: {
        keepCase: true,
        longs: String,
        enums: String,
        defaults: true,
        oneofs: true,
      },
    },
  });

  app.use(
    '/docs/json',
    expressStatic(join(process.cwd(), 'service-wallet.json')),
  );

  const corsOrigins =
    corsConfig !== '*'
      ? corsConfig?.split(',').map((origin) => origin.trim())
      : true;

  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
    credentials: true,
    exposedHeaders: ['Content-Range', 'X-Content-Range'],
  });

  setupSwagger(app);

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  await app.startAllMicroservices();
  await app.listen(port, host);

  logger.log(`🚀 Server:${await app.getUrl()}`);
  logger.log(`📖 Docs: ${await app.getUrl()}/docs`);
}
bootstrap();
