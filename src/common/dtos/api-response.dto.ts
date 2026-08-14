import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Standard API Success Response
 * Consistent format for all successful API calls.
 */
export class ApiResponseDto<T> {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiPropertyOptional({ example: 'Operation successful' })
  message?: string;

  @ApiPropertyOptional()
  data?: T;

  @ApiPropertyOptional()
  meta?: any;

  constructor(data?: T, message?: string, meta?: any) {
    this.success = true;
    if (message) this.message = message;
    if (data !== undefined) this.data = data;
    if (meta) this.meta = meta;
  }
}

/**
 * Standard API Error Response
 * Consistent format for all API errors.
 */
export class ApiErrorResponseDto {
  @ApiProperty({ example: false })
  success!: boolean;

  @ApiProperty({ example: 'Validation Error' })
  message!: string;

  @ApiPropertyOptional({ example: ['email must be an email'] })
  errors?: any;

  @ApiProperty({ example: 400 })
  statusCode!: number;

  @ApiProperty({ example: '2023-10-27T10:00:00.000Z' })
  timestamp!: string;

  @ApiProperty({ example: '/api/v1/users' })
  path!: string;
}
