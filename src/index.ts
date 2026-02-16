// ============================================================
// arabic-normalizer  —  public API
// ============================================================

export { normalize } from './normalizer.js';

// Individual transform functions (for advanced / selective use)
export {
    removeDiacritics,
    normalizeAlef,
    normalizeDigits,
    trimAndCollapse,
} from './normalizer.js';

// Types
export type { NormalizeOptions } from './types.js';

// Constants (for power users who want to build custom pipelines)
export {
    ALEF,
    ALEF_HAMZA_ABOVE,
    ALEF_HAMZA_BELOW,
    ALEF_MADDA,
    ALEF_WASLA,
    ALEF_VARIANTS_REGEX,
    ARABIC_INDIC_DIGITS_REGEX,
    ARABIC_INDIC_TO_WESTERN,
    ARABIC_PUNCTUATION_REGEX,
    DIACRITICS_REGEX,
    DAMMA,
    DAMMATAN,
    FATHA,
    FATHATAN,
    KASRA,
    KASRATAN,
    MADDAH_ABOVE,
    SHADDA,
    SUKUN,
    SUPERSCRIPT_ALEF,
} from './constants.js';
