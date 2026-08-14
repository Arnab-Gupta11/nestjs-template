import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';

export enum SortOrder {
  ASC = 'asc',
  DESC = 'desc',
}

/**
 * Base Pagination Request DTO
 * Other feature-specific DTOs can extend this.
 */
export class PaginationQueryDto {
  @ApiPropertyOptional({ minimum: 1, default: 1 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ minimum: 1, maximum: 100, default: 10 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 10;

  @ApiPropertyOptional({ enum: SortOrder, default: SortOrder.DESC })
  @IsEnum(SortOrder)
  @IsOptional()
  order?: SortOrder = SortOrder.DESC;

  @ApiPropertyOptional({ description: 'Field to sort by', default: 'createdAt' })
  @IsString()
  @IsOptional()
  sortBy?: string = 'createdAt';

  @ApiPropertyOptional({ description: 'Search term' })
  @IsString()
  @IsOptional()
  search?: string;
}

/**
 * Pagination Meta Information
 */
export class PaginationMetaDto {
  @ApiProperty()
  total!: number;

  @ApiProperty()
  page!: number;

  @ApiProperty()
  limit!: number;

  @ApiProperty()
  totalPages!: number;

  @ApiProperty()
  hasNextPage!: boolean;

  @ApiProperty()
  hasPreviousPage!: boolean;
}

/**
 * Pagination Links Information
 */
export class PaginationLinksDto {
  @ApiProperty()
  first!: string;

  @ApiProperty()
  last!: string;

  @ApiProperty()
  current!: string;

  @ApiProperty({ nullable: true })
  next!: string | null;

  @ApiProperty({ nullable: true })
  previous!: string | null;
}

/**
 * Paginated Response DTO
 */
export class PaginatedResponseDto<T> {
  @ApiProperty({ isArray: true })
  data: T[];

  @ApiProperty({ type: () => PaginationMetaDto })
  meta: PaginationMetaDto;

  @ApiProperty({ type: () => PaginationLinksDto })
  links: PaginationLinksDto;

  constructor(
    data: T[],
    meta: { total: number; page: number; limit: number },
    baseUrl: string = '',
  ) {
    this.data = data;
    const totalPages = Math.ceil(meta.total / meta.limit) || 1;
    
    this.meta = {
      total: meta.total,
      page: meta.page,
      limit: meta.limit,
      totalPages,
      hasNextPage: meta.page < totalPages,
      hasPreviousPage: meta.page > 1,
    };

    // Helper to safely construct URLs ensuring no double query params if ?limit is already in baseUrl
    const buildUrl = (p: number) => {
      if (!baseUrl) return '';
      const url = new URL(baseUrl);
      url.searchParams.set('limit', meta.limit.toString());
      url.searchParams.set('page', p.toString());
      return url.toString();
    };

    this.links = {
      first: buildUrl(1),
      last: buildUrl(totalPages),
      current: buildUrl(meta.page),
      next: this.meta.hasNextPage ? buildUrl(meta.page + 1) : null,
      previous: this.meta.hasPreviousPage ? buildUrl(meta.page - 1) : null,
    };
  }
}
