export class DateUtil {
  /**
   * Returns the current date in ISO format.
   */
  static nowIso(): string {
    return new Date().toISOString();
  }

  /**
   * Adds the specified number of days to a given date.
   * @param date Date to modify
   * @param days Number of days to add
   */
  static addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }

  /**
   * Checks if a given date is in the past.
   * @param date Date to check
   */
  static isPast(date: Date): boolean {
    return date.getTime() < Date.now();
  }
}
