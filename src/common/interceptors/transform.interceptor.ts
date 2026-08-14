import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponseDto } from '../dtos/api-response.dto';

/**
 * TransformInterceptor ensures all successful API responses follow a consistent format.
 * It wraps the returned data in the ApiResponseDto format.
 * If the response is already formatted as ApiResponseDto, it passes it through.
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ApiResponseDto<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponseDto<T>> {
    return next.handle().pipe(
      map((data) => {
        // If data is already wrapped in ApiResponseDto (e.g., from a paginated response),
        // return it as is to avoid double wrapping.
        if (data && data.success !== undefined && (data.data !== undefined || data.message !== undefined)) {
          return data;
        }

        // Standardize response
        return new ApiResponseDto<T>(data);
      }),
    );
  }
}
