/**
 * Options controlling which normalization steps to apply.
 *
 * Every flag defaults to `true` when omitted, meaning **all
 * normalizations are applied** unless you explicitly opt out.
 */
export interface NormalizeOptions {
    /**
     * Remove all Arabic diacritics (tashkeel / حركات).
     * e.g.  بَحْثٌ  →  بحث
     * @default true
     */
    removeDiacritics?: boolean;
    /**
     * Normalize Alef variants (أ إ آ ٱ) to plain Alef (ا).
     * e.g.  أحمد  →  احمد
     * @default true
     */
    normalizeAlef?: boolean;
    /**
     * Convert Arabic-Indic digits (٠-٩) to Western digits (0-9).
     * e.g.  ١٢٣  →  123
     * @default false
     */
    normalizeDigits?: boolean;
    /**
     * Trim leading/trailing whitespace and collapse internal
     * runs of whitespace to a single space.
     * @default true
     */
    trimAndCollapse?: boolean;
}
//# sourceMappingURL=types.d.ts.map