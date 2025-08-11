import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

const paginatedDtoCache: Map<string, new () => unknown> = new Map();
/**
 * Base response DTO containing common response properties
 * @property statusCode - HTTP status code of the response
 * @property timestamp - Timestamp when the response was generated
 * @property message - Response message
 */
export abstract class ApiBaseResponseDto {
  @ApiProperty({ description: 'HTTP Status code', example: 200 })
  statusCode: number;

  @ApiProperty({
    description: 'Timestamp of the response',
    example: new Date().toISOString(),
  })
  timestamp: string;

  @ApiProperty({ description: 'Response message', example: 'Success' })
  message: string;
}

/**
 * Generic response DTO extending base response with typed data
 * @template T - Type of the response data
 * @property data - Response data of type T
 */
export abstract class ApiResponseDto<T> extends ApiBaseResponseDto {
  abstract data: T;
}

/**
 * Creates a Swagger response type for single item responses
 * @template TModel - Type of the model
 * @param model - Model class constructor
 * @returns Response type class for Swagger documentation
 */
export function SwaggerResponse<TModel>(model: new () => TModel) {
  /**
   * Generates a Swagger-compatible response type for a given model.
   *
   * This function dynamically creates a class that extends `ApiResponseDto` and includes
   * a `data` property of the specified model type. The generated class is decorated with
   * Swagger and class-transformer metadata to ensure proper serialization and documentation.
   */
  class SwaggerResponseType extends ApiResponseDto<TModel> {
    @ApiProperty({ type: () => model, description: 'Response data' })
    @Type(() => model)
    data: TModel;
  }

  Object.defineProperty(SwaggerResponseType, 'name', {
    value: `${model.name}Response`,
  });

  return SwaggerResponseType;
}
