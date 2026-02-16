import type { NormalizeOptions } from './types.js';
/**
 * Remove all Arabic diacritics (tashkeel) from the text.
 *
 * @example
 * ```ts
 * removeDiacritics('بَحْثٌ'); // → 'بحث'
 * ```
 */
export declare function removeDiacritics(text: string): string;
/**
 * Replace Alef variants (أ إ آ ٱ) with plain Alef (ا).
 *
 * @example
 * ```ts
 * normalizeAlef('أحمد'); // → 'احمد'
 * ```
 */
export declare function normalizeAlef(text: string): string;
/**
 * Convert Arabic-Indic digits (٠-٩) to Western digits (0-9).
 *
 * @example
 * ```ts
 * normalizeDigits('١٢٣'); // → '123'
 * ```
 */
export declare function normalizeDigits(text: string): string;
/**
 * Trim whitespace and collapse internal runs to a single space.
 */
export declare function trimAndCollapse(text: string): string;
/**
 * Normalize Arabic text by applying a configurable pipeline of
 * transformations. With no options (or `{}`), the safe defaults
 * are used — see {@link NormalizeOptions} for full details.
 *
 * @example
 * ```ts
 * import { normalize } from 'arabic-normalizer';
 *
 * normalize('أحمد');          // → 'احمد'
 * normalize('بَحْثٌ');        // → 'بحث'
 * ```
 */
export declare function normalize(text: string, options?: NormalizeOptions): string;
//# sourceMappingURL=normalizer.d.ts.map