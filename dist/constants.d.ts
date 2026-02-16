/** Fathatan  (تنوين فتح) ◌ً  U+064B */
export declare const FATHATAN = "\u064B";
/** Dammatan  (تنوين ضم) ◌ٌ  U+064C */
export declare const DAMMATAN = "\u064C";
/** Kasratan  (تنوين كسر) ◌ٍ  U+064D */
export declare const KASRATAN = "\u064D";
/** Fatha  (فتحة) ◌َ  U+064E */
export declare const FATHA = "\u064E";
/** Damma  (ضمة) ◌ُ  U+064F */
export declare const DAMMA = "\u064F";
/** Kasra  (كسرة) ◌ِ  U+0650 */
export declare const KASRA = "\u0650";
/** Shadda  (شدّة) ◌ّ  U+0651 */
export declare const SHADDA = "\u0651";
/** Sukun  (سكون) ◌ْ  U+0652 */
export declare const SUKUN = "\u0652";
/** Maddah Above ◌ٓ  U+0653 */
export declare const MADDAH_ABOVE = "\u0653";
/** Superscript Alef ◌ٰ  U+0670 */
export declare const SUPERSCRIPT_ALEF = "\u0670";
/**
 * Regex matching **all** Arabic diacritical marks (tashkeel).
 * Covers U+064B – U+065F and U+0670 (superscript alef).
 */
export declare const DIACRITICS_REGEX: RegExp;
/** Alef with Madda Above  آ  U+0622 */
export declare const ALEF_MADDA = "\u0622";
/** Alef with Hamza Above  أ  U+0623 */
export declare const ALEF_HAMZA_ABOVE = "\u0623";
/** Alef with Hamza Below  إ  U+0625 */
export declare const ALEF_HAMZA_BELOW = "\u0625";
/** Alef Wasla  ٱ  U+0671 */
export declare const ALEF_WASLA = "\u0671";
/** Plain Alef  ا  U+0627 */
export declare const ALEF = "\u0627";
/** Regex matching all Alef variants that should map to plain Alef. */
export declare const ALEF_VARIANTS_REGEX: RegExp;
/**
 * Regex matching common Arabic punctuation and special marks
 * that may appear in raw text and should optionally be cleaned.
 */
export declare const ARABIC_PUNCTUATION_REGEX: RegExp;
/**
 * Regex matching Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩).
 */
export declare const ARABIC_INDIC_DIGITS_REGEX: RegExp;
/**
 * Map from Arabic-Indic digit codepoint offset to Western digit.
 */
export declare const ARABIC_INDIC_TO_WESTERN: Record<string, string>;
//# sourceMappingURL=constants.d.ts.map