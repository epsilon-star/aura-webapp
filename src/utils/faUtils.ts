/**
 * Persian/Farsi Translation and Layout Utilities
 */

/**
 * Converts English digits in a string or number to Persian digits.
 */
export function toPersianDigits(input: string | number | null | undefined): string {
  if (input === null || input === undefined) return '';
  const str = input.toString();
  const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (char) => farsiDigits[parseInt(char, 10)]);
}

/**
 * Formats USD amounts into professional Tomans.
 * Formula: Price * 10,000 (e.g., $19.50 becomes 195,000 Tomans)
 */
export function formatPriceFA(price: number): string {
  const tomanValue = Math.round(price * 10) * 10000;
  return toPersianDigits(tomanValue.toLocaleString('en-US')) + ' تومان';
}

/**
 * Formats ratings (e.g., 4.9 out of 5) into Persian formatting.
 */
export function formatRating(rating: number): string {
  return toPersianDigits(rating.toFixed(1));
}
