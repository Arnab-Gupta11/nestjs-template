import { Injectable, Inject } from '@nestjs/common';
import { StorageProvider } from './interfaces/storage-provider.interface';

export const STORAGE_PROVIDER_TOKEN = 'STORAGE_PROVIDER_TOKEN';

@Injectable()
export class StorageService {
  constructor(
    @Inject(STORAGE_PROVIDER_TOKEN)
    private readonly storageProvider: StorageProvider,
  ) {}

  /**
   * Upload a file using the configured storage provider
   */
  async uploadFile(file: Express.Multer.File, path?: string): Promise<string> {
    return this.storageProvider.upload(file, path);
  }

  /**
   * Delete a file using the configured storage provider
   */
  async deleteFile(path: string): Promise<void> {
    return this.storageProvider.delete(path);
  }
}
