import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import type { Transporter, SendMailOptions, SentMessageInfo } from 'nodemailer';

export interface SendMailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  cc?: string | string[];
  bcc?: string | string[];
  attachments?: SendMailOptions['attachments'];
}

/**
 * MailerService is a thin wrapper around Nodemailer.
 * It knows HOW to send emails (transport configuration).
 * It does NOT know WHAT to send (templates live in notifications/).
 *
 * Execution flow:
 * NotificationsService → MailerService.sendMail() → Nodemailer → SMTP
 */
@Injectable()
export class MailerService {
  private readonly logger = new Logger(MailerService.name);
  private readonly transporter: Transporter;
  private readonly fromName: string;
  private readonly fromAddress: string;

  constructor(private readonly configService: ConfigService) {
    this.fromName = this.configService.get<string>('mailer.from.name', 'NestJS Template');
    this.fromAddress = this.configService.get<string>(
      'mailer.from.address',
      'noreply@example.com',
    );

    this.transporter = nodemailer.createTransport({
      host: this.configService.get<string>('mailer.host', 'localhost'),
      port: this.configService.get<number>('mailer.port', 587),
      secure: this.configService.get<boolean>('mailer.secure', false),
      auth: {
        user: this.configService.get<string>('mailer.auth.user'),
        pass: this.configService.get<string>('mailer.auth.pass'),
      },
    });
  }

  /**
   * Send a raw email.
   * @param payload - Email details (to, subject, html, etc.)
   * @returns SentMessageInfo from Nodemailer
   */
  async sendMail(payload: SendMailPayload): Promise<SentMessageInfo> {
    try {
      const result = await this.transporter.sendMail({
        from: `"${this.fromName}" <${this.fromAddress}>`,
        to: Array.isArray(payload.to) ? payload.to.join(', ') : payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        cc: payload.cc,
        bcc: payload.bcc,
        attachments: payload.attachments,
      });

      this.logger.log(`📧 Email sent to ${Array.isArray(payload.to) ? payload.to.join(', ') : payload.to} [messageId: ${String(result.messageId)}]`);
      return result;
    } catch (error) {
      this.logger.error(`❌ Failed to send email to ${Array.isArray(payload.to) ? payload.to.join(', ') : payload.to}`, error);
      throw error;
    }
  }

  /**
   * Verify the SMTP transport connection.
   * Useful for health checks.
   */
  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      return true;
    } catch {
      return false;
    }
  }
}
