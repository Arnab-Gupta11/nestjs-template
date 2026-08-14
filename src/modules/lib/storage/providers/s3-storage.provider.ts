import { Injectable, Logger } from '@nestjs/common';
import { StorageProvider } from '../interfaces/storage-provider.interface';
import { S3Client, PutObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class S3StorageProvider implements StorageProvider {
  private s3: S3Client;
  private readonly logger = new Logger(S3StorageProvider.name);

  constructor(private configService: ConfigService) {
    this.s3 = new S3Client({
      region: this.configService.get<string>('storage.aws.region', 'us-east-1'),
      credentials: {
        accessKeyId: this.configService.get<string>('storage.aws.accessKeyId', ''),
        secretAccessKey: this.configService.get<string>('storage.aws.secretAccessKey', ''),
      },
    });
  }

  async upload(file: Express.Multer.File, subpath: string = ''): Promise<string> {
    const uniqueFilename = `${Date.now()}-${file.originalname}`;
    const key = subpath ? `${subpath}/${uniqueFilename}` : uniqueFilename;
    const bucket = this.configService.get<string>('storage.aws.bucket', '');

    try {
      await this.s3.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: file.buffer,
          ContentType: file.mimetype,
          // ACL: 'public-read' // Enable if public access is allowed
        }),
      );

      // Return the public URL
      return `https://${bucket}.s3.${this.configService.get<string>('storage.aws.region', 'us-east-1')}.amazonaws.com/${key}`;
    } catch (error) {
      this.logger.error('S3 Upload Failed', error);
      throw new Error('Failed to upload file to S3');
    }
  }

  async delete(url: string): Promise<void> {
    const bucket = this.configService.get<string>('storage.aws.bucket', '');
    const urlParts = url.split('.amazonaws.com/');
    if (urlParts.length !== 2) return;
    
    const key = urlParts[1];

    try {
      await this.s3.send(
        new DeleteObjectCommand({
          Bucket: bucket,
          Key: key,
        }),
      );
    } catch (error) {
      this.logger.error('S3 Delete Failed', error);
      throw new Error('Failed to delete file from S3');
    }
  }
}
