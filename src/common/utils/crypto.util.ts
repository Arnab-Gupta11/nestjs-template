import * as crypto from 'crypto';
import * as bcrypt from 'bcryptjs';

export class CryptoUtil {
  private static readonly SALT_ROUNDS = 10;
  /**
   * Generate a random string of specified length
   */
  static generateRandomString(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex').slice(0, length);
  }

  /**
   * Generate a secure random UUID (v4)
   */
  static generateUUID(): string {
    return crypto.randomUUID();
  }

  /**
   * Generate a 6-digit OTP code
   */
  static generateOTP(): string {
    return Math.floor(100000 + Math.random() * 900000).toString();
  }

  /**
   * Hash a plain text string using bcrypt
   */
  static async hash(plainText: string): Promise<string> {
    const salt = await bcrypt.genSalt(this.SALT_ROUNDS);
    return bcrypt.hash(plainText, salt);
  }

  /**
   * Compare a plain text string against a hash
   */
  static async compare(plainText: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plainText, hash);
  }
}
