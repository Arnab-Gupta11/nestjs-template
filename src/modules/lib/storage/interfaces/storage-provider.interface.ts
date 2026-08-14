export interface StorageProvider {
  /**
   * Uploads a file and returns its public URL or access path
   */
  upload(file: Express.Multer.File, path?: string): Promise<string>;

  /**
   * Deletes a file by its URL or access path
   */
  delete(path: string): Promise<void>;
}
