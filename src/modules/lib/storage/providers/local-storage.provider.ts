import { Injectable } from '@nestjs/common';
import { StorageProvider } from '../interfaces/storage-provider.interface';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class LocalStorageProvider implements StorageProvider {
  private readonly uploadDir = path.join(process.cwd(), 'uploads');

  constructor() {
    // Ensure upload directory exists
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async upload(file: Express.Multer.File, subpath: string = ''): Promise<string> {
    const uniqueFilename = `${Date.now()}-${file.originalname}`;
    const destinationPath = path.join(this.uploadDir, subpath);

    if (!fs.existsSync(destinationPath)) {
      fs.mkdirSync(destinationPath, { recursive: true });
    }

    const fullPath = path.join(destinationPath, uniqueFilename);
    fs.writeFileSync(fullPath, file.buffer);

    // Return the relative URL to access the file
    return `/uploads/${subpath ? subpath + '/' : ''}${uniqueFilename}`;
  }

  async delete(filePath: string): Promise<void> {
    // filePath is expected to be /uploads/...
    const absolutePath = path.join(process.cwd(), filePath);
    if (fs.existsSync(absolutePath)) {
      fs.unlinkSync(absolutePath);
    }
  }
}
