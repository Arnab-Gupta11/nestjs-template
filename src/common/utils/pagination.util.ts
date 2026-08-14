/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import { PaginationQueryDto, PaginatedResponseDto } from '../dtos/pagination.dto';

/**
 * Interface representing a Prisma Delegate structure roughly,
 * allowing us to pass `this.prisma.model` securely.
 */
export interface PrismaDelegate {
  findMany(args: any): Promise<any[]>;
  count(args: { where?: any }): Promise<number>;
}

/**
 * A highly optimized, generic utility for paginating Prisma queries.
 * 
 * @param model The Prisma model delegate (e.g., `this.prisma.user`)
 * @param query The incoming PaginationQueryDto (contains page, limit, sortBy, order)
 * @param args Additional Prisma query arguments (like `where`, `include`, `select`)
 * @param baseUrl The base URL of the request, passed from the controller to build links
 * @returns A fully formatted PaginatedResponseDto with data, meta, and links
 */
export async function paginate<T, A>(
  model: PrismaDelegate,
  query: PaginationQueryDto,
  args: A = {} as A,
  baseUrl: string = '',
): Promise<PaginatedResponseDto<T>> {
  const page = query.page ?? 1;
  const limit = query.limit ?? 10;
  const skip = (page - 1) * limit;

  // Extract where clause for the count query
  const where = (args as any).where || {};

  // Construct ordering based on the DTO
  const orderBy = query.sortBy
    ? { [query.sortBy]: query.order ?? 'desc' }
    : (args as any).orderBy;

  // Run data fetch and count simultaneously for maximum performance
  const [data, total] = await Promise.all([
    model.findMany({
      ...args,
      skip,
      take: limit,
      ...(orderBy && { orderBy }),
    }),
    model.count({ where }),
  ]);

  // Construct and return the final DTO (which handles the meta and links generation)
  return new PaginatedResponseDto<T>(data as T[], { total, page, limit }, baseUrl);
}
