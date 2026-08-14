import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';
import { Prisma } from '@prisma/client';
import { ApiErrorResponseDto } from '../dtos/api-response.dto';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  constructor(private readonly httpAdapterHost: HttpAdapterHost) {}

  catch(exception: unknown, host: ArgumentsHost): void {
    const { httpAdapter } = this.httpAdapterHost;
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const path = httpAdapter.getRequestUrl(request);

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors = null;

    if (exception instanceof HttpException) {
      // NestJS HttpExceptions (BadRequest, NotFound, etc.)
      statusCode = exception.getStatus();
      const response = exception.getResponse() as any;
      message = typeof response === 'string' ? response : response.message || exception.message;
      if (typeof response === 'object' && response.error) {
        errors = response.message; // Validation errors array
      }
    } else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      // Prisma Errors mapping
      switch (exception.code) {
        case 'P2002': // Unique constraint violation
          statusCode = HttpStatus.CONFLICT;
          message = 'A record with this value already exists';
          break;
        case 'P2025': // Record not found
          statusCode = HttpStatus.NOT_FOUND;
          message = 'Record not found';
          break;
        case 'P2003': // Foreign key constraint failed
          statusCode = HttpStatus.BAD_REQUEST;
          message = 'Related record does not exist';
          break;
        default:
          statusCode = HttpStatus.BAD_REQUEST;
          message = 'Database request failed';
      }
      this.logger.error(`[Prisma Error ${exception.code}]: ${exception.message}`);
    } else {
      // Unknown Errors
      this.logger.error(
        `[Unhandled Exception]: ${exception instanceof Error ? exception.message : 'Unknown'}`,
        exception instanceof Error ? exception.stack : '',
      );
    }

    const errorResponse: ApiErrorResponseDto = {
      success: false,
      statusCode,
      message,
      ...(errors && { errors }),
      timestamp: new Date().toISOString(),
      path,
    };

    httpAdapter.reply(ctx.getResponse(), errorResponse, statusCode);
  }
}
