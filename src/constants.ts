// ============================================================
// Arabic Unicode Constants
// ============================================================

// --- Diacritics (Tashkeel / حركات) ---

/** Fathatan  (تنوين فتح) ◌ً  U+064B */
export const FATHATAN = '\u064B';

/** Dammatan  (تنوين ضم) ◌ٌ  U+064C */
export const DAMMATAN = '\u064C';

/** Kasratan  (تنوين كسر) ◌ٍ  U+064D */
export const KASRATAN = '\u064D';

/** Fatha  (فتحة) ◌َ  U+064E */
export const FATHA = '\u064E';

/** Damma  (ضمة) ◌ُ  U+064F */
export const DAMMA = '\u064F';

/** Kasra  (كسرة) ◌ِ  U+0650 */
export const KASRA = '\u0650';

/** Shadda  (شدّة) ◌ّ  U+0651 */
export const SHADDA = '\u0651';

/** Sukun  (سكون) ◌ْ  U+0652 */
export const SUKUN = '\u0652';

/** Maddah Above ◌ٓ  U+0653 */
export const MADDAH_ABOVE = '\u0653';

/** Superscript Alef ◌ٰ  U+0670 */
export const SUPERSCRIPT_ALEF = '\u0670';

/**
 * Regex matching **all** Arabic diacritical marks (tashkeel).
 * Covers U+064B – U+065F and U+0670 (superscript alef).
 */
export const DIACRITICS_REGEX = /[\u064B-\u065F\u0670]/g;

// --- Alef Variants ---

/** Alef with Madda Above  آ  U+0622 */
export const ALEF_MADDA = '\u0622';

/** Alef with Hamza Above  أ  U+0623 */
export const ALEF_HAMZA_ABOVE = '\u0623';

/** Alef with Hamza Below  إ  U+0625 */
export const ALEF_HAMZA_BELOW = '\u0625';

/** Alef Wasla  ٱ  U+0671 */
export const ALEF_WASLA = '\u0671';

/** Plain Alef  ا  U+0627 */
export const ALEF = '\u0627';

/** Regex matching all Alef variants that should map to plain Alef. */
export const ALEF_VARIANTS_REGEX = /[\u0622\u0623\u0625\u0671]/g;

// --- Miscellaneous ---

/**
 * Regex matching common Arabic punctuation and special marks
 * that may appear in raw text and should optionally be cleaned.
 */
export const ARABIC_PUNCTUATION_REGEX = /[\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4]/g;

/**
 * Regex matching Arabic-Indic digits (٠١٢٣٤٥٦٧٨٩).
 */
export const ARABIC_INDIC_DIGITS_REGEX = /[\u0660-\u0669]/g;

/**
 * Map from Arabic-Indic digit codepoint offset to Western digit.
 */
export const ARABIC_INDIC_TO_WESTERN: Record<string, string> = {
    '\u0660': '0',
    '\u0661': '1',
    '\u0662': '2',
    '\u0663': '3',
    '\u0664': '4',
    '\u0665': '5',
    '\u0666': '6',
    '\u0667': '7',
    '\u0668': '8',
    '\u0669': '9',
};
