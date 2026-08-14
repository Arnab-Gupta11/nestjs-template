import { SetMetadata } from '@nestjs/common';
import { IS_PUBLIC_KEY } from '../constants/metadata.constants';

/**
 * Decorator to mark a route as public (bypasses JWT Auth Guard).
 * Example: @Public()
 */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
