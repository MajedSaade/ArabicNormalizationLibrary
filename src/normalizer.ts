import {
    ALEF,
    ALEF_VARIANTS_REGEX,
    ARABIC_INDIC_DIGITS_REGEX,
    ARABIC_INDIC_TO_WESTERN,
    DIACRITICS_REGEX,
} from './constants.js';
import type { NormalizeOptions } from './types.js';

/**
 * Default options – enables the most common, non-destructive
 * normalization steps.
 */
const DEFAULT_OPTIONS: Required<NormalizeOptions> = {
    removeDiacritics: true,
    normalizeAlef: true,
    normalizeDigits: false,
    trimAndCollapse: true,
};

// ──────────────────────────────────────────────
// Individual normalizer functions
// ──────────────────────────────────────────────

/**
 * Remove all Arabic diacritics (tashkeel) from the text.
 *
 * @example
 * ```ts
 * removeDiacritics('بَحْثٌ'); // → 'بحث'
 * ```
 */
export function removeDiacritics(text: string): string {
    return text.replace(DIACRITICS_REGEX, '');
}

/**
 * Replace Alef variants (أ إ آ ٱ) with plain Alef (ا).
 *
 * @example
 * ```ts
 * normalizeAlef('أحمد'); // → 'احمد'
 * ```
 */
export function normalizeAlef(text: string): string {
    return text.replace(ALEF_VARIANTS_REGEX, ALEF);
}

/**
 * Convert Arabic-Indic digits (٠-٩) to Western digits (0-9).
 *
 * @example
 * ```ts
 * normalizeDigits('١٢٣'); // → '123'
 * ```
 */
export function normalizeDigits(text: string): string {
    return text.replace(
        ARABIC_INDIC_DIGITS_REGEX,
        (match) => ARABIC_INDIC_TO_WESTERN[match] ?? match,
    );
}

/**
 * Trim whitespace and collapse internal runs to a single space.
 */
export function trimAndCollapse(text: string): string {
    return text.replace(/\s+/g, ' ').trim();
}

// ──────────────────────────────────────────────
// Main normalize function
// ──────────────────────────────────────────────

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
export function normalize(text: string, options?: NormalizeOptions): string {
    const opts: Required<NormalizeOptions> = { ...DEFAULT_OPTIONS, ...options };
    let result = text;

    if (opts.removeDiacritics) result = removeDiacritics(result);
    if (opts.normalizeAlef) result = normalizeAlef(result);
    if (opts.normalizeDigits) result = normalizeDigits(result);
    if (opts.trimAndCollapse) result = trimAndCollapse(result);

    return result;
}
