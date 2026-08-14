import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MailerService } from './mailer.service';

/**
 * Global Mailer Module — raw email transport wrapper.
 * Business-specific email templates live in modules/shared/notifications.
 */
@Global()
@Module({
  imports: [ConfigModule],
  providers: [MailerService],
  exports: [MailerService],
})
export class MailerModule {}
