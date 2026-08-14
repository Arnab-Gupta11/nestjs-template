import { ValidationPipe, ValidationPipeOptions } from '@nestjs/common';

/**
 * Global ValidationPipe Configuration
 * - whitelist: Automatically strip non-whitelisted properties (those without decorators).
 * - transform: Automatically transform payloads to be objects typed according to their DTO classes.
 * - forbidNonWhitelisted: Throw an error if non-whitelisted properties are present.
 */
export const validationPipeOptions: ValidationPipeOptions = {
  whitelist: true,
  transform: true,
  forbidNonWhitelisted: true,
  transformOptions: {
    enableImplicitConversion: true,
  },
};

export const globalValidationPipe = new ValidationPipe(validationPipeOptions);
