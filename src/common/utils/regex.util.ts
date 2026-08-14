export const RegexUtil = {
  /**
   * Matches standard email addresses.
   */
  EMAIL: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,

  /**
   * Matches strong passwords.
   * - At least 8 characters long
   * - Contains at least one lowercase letter
   * - Contains at least one uppercase letter
   * - Contains at least one number
   * - Contains at least one special character
   */
  STRONG_PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,

  /**
   * Matches international phone numbers.
   * Allows optional '+' prefix, digits, spaces, dashes, and parentheses.
   */
  PHONE_NUMBER: /^\+?[1-9]\d{1,14}$/,

  /**
   * Matches alphanumeric strings only.
   */
  ALPHANUMERIC: /^[a-zA-Z0-9]+$/,

  /**
   * Matches a valid URL.
   */
  URL: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
};
