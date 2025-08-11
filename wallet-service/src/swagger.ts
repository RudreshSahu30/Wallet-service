import { INestApplication, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
// skipcq: JS-C1003
import * as fs from 'fs';
// skipcq: JS-C1003
import * as path from 'path';

/**
 * Sets up Swagger documentation for the NestJS application
 * @param app - The NestJS application instance
 * @description Configures and initializes Swagger documentation with authentication,
 * servers, and generates JSON documentation file if configured
 */
export default function setupSwagger(app: INestApplication): void {
  const config = app.get(ConfigService);

  const swaggerConfig = {
    name: config.get<string>('doc.name') ?? '',
    description: config.get<string>('doc.description') ? '' : '',
    version: config.get<string>('doc.version') ?? '',
    prefix: config.get<string>('doc.prefix') ?? '',
    outputPath: config.get<string>('doc.outputPath') ?? '',
    jsonFilename: config.get<string>('doc.jsonFilename') ?? '',
    generateJson: config.get<boolean>('doc.generateJson') ?? false,
  };

  const document = SwaggerModule.createDocument(
    app,
    new DocumentBuilder()
      .setTitle(swaggerConfig.name)
      .setDescription(swaggerConfig.description)
      .setVersion(swaggerConfig.version)
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
        'accessToken',
      )
      .addServer('/')
      .addServer('/ApiGateway')

      .build(),
    {
      deepScanRoutes: true,
    },
  );

  //   // Save JSON file
  generateSwaggerJsonFile(app, document, swaggerConfig);

  SwaggerModule.setup(swaggerConfig.prefix, app, document, {
    explorer: true,
    swaggerOptions: {
      docExpansion: 'none',
      persistAuthorization: true,
      tagsSorter: 'alpha',
      filter: true,
    },
  });
}

/**
 * Generates a Swagger JSON file from the API documentation
 * @param app - The NestJS application instance
 * @param document - The Swagger document object
 * @param config - Configuration object containing output settings
 * @param config.outputPath - Directory path where the JSON file will be saved
 * @param config.jsonFilename - Name of the JSON file to be generated
 * @param config.generateJson - Flag to enable/disable JSON file generation
 */
function generateSwaggerJsonFile(
  app: INestApplication,
  document: OpenAPIObject,
  config: {
    outputPath: string;
    jsonFilename: string;
    generateJson: boolean;
  },
): void {
  const logger = new Logger('SwaggerGenerator');

  try {
    logger.log('Generating Swagger JSON file...');
    if (!config.generateJson) {
      return;
    }

    if (!fs.existsSync(config.outputPath)) {
      fs.mkdirSync(config.outputPath, { recursive: true });
    }

    const jsonContent = JSON.stringify(document, null, 2);
    const jsonPath = path.join(config.outputPath, config.jsonFilename);
    fs.writeFileSync(jsonPath, jsonContent, 'utf8');
    logger.log(`Swagger JSON file generated at: ${jsonPath}`);
  } catch (error) {
    logger.error('Failed to generate Swagger JSON file:', error);
  }
}
