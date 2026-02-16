import { describe, it, expect } from 'vitest';
import {
    normalize,
    removeDiacritics,
    normalizeAlef,
    normalizeDigits,
    trimAndCollapse,
} from '../src/normalizer';

// ──────────────────────────────────────────────
// Individual function tests
// ──────────────────────────────────────────────

describe('removeDiacritics', () => {
    it('removes fatha, damma, kasra', () => {
        expect(removeDiacritics('بَحْثٌ')).toBe('بحث');
    });

    it('removes shadda', () => {
        expect(removeDiacritics('مُحَمَّد')).toBe('محمد');
    });

    it('removes tanween', () => {
        expect(removeDiacritics('كِتَابًا')).toBe('كتابا');
    });

    it('removes sukun', () => {
        expect(removeDiacritics('مِنْ')).toBe('من');
    });

    it('leaves text without diacritics unchanged', () => {
        expect(removeDiacritics('بحث')).toBe('بحث');
    });

    it('handles empty string', () => {
        expect(removeDiacritics('')).toBe('');
    });
});

describe('normalizeAlef', () => {
    it('normalizes Alef with Hamza Above', () => {
        expect(normalizeAlef('أحمد')).toBe('احمد');
    });

    it('normalizes Alef with Hamza Below', () => {
        expect(normalizeAlef('إسلام')).toBe('اسلام');
    });

    it('normalizes Alef with Madda', () => {
        expect(normalizeAlef('آمال')).toBe('امال');
    });

    it('normalizes Alef Wasla', () => {
        expect(normalizeAlef('ٱلرَّحْمَن')).toBe('الرَّحْمَن');
    });

    it('leaves plain Alef unchanged', () => {
        expect(normalizeAlef('احمد')).toBe('احمد');
    });
});

describe('normalizeDigits', () => {
    it('converts Arabic-Indic digits to Western', () => {
        expect(normalizeDigits('١٢٣٤٥٦٧٨٩٠')).toBe('1234567890');
    });

    it('leaves Western digits unchanged', () => {
        expect(normalizeDigits('123')).toBe('123');
    });

    it('handles mixed text', () => {
        expect(normalizeDigits('عام ٢٠٢٥')).toBe('عام 2025');
    });
});

describe('trimAndCollapse', () => {
    it('trims leading and trailing whitespace', () => {
        expect(trimAndCollapse('  بحث  ')).toBe('بحث');
    });

    it('collapses multiple internal spaces', () => {
        expect(trimAndCollapse('بحث   عن   شيء')).toBe('بحث عن شيء');
    });

    it('handles tabs and newlines', () => {
        expect(trimAndCollapse('بحث\t\nعن')).toBe('بحث عن');
    });
});

// ──────────────────────────────────────────────
// Main normalize() pipeline tests
// ──────────────────────────────────────────────

describe('normalize (default options)', () => {
    it('removes diacritics and normalizes Alef', () => {
        expect(normalize('أَحْمَد')).toBe('احمد');
    });

    it('removes diacritics from fully vocalized text', () => {
        expect(normalize('بَحْثٌ')).toBe('بحث');
    });

    it('normalizes Alef with Hamza', () => {
        expect(normalize('أحمد')).toBe('احمد');
    });

    it('does NOT normalize digits by default', () => {
        expect(normalize('١٢٣')).toBe('١٢٣');
    });

    it('trims and collapses whitespace', () => {
        expect(normalize('  أحمد   بحث  ')).toBe('احمد بحث');
    });
});

describe('normalize (custom options)', () => {
    it('enables digit normalization', () => {
        expect(normalize('عام ٢٠٢٥', { normalizeDigits: true })).toBe('عام 2025');
    });

    it('disables diacritic removal', () => {
        expect(normalize('بَحْثٌ', { removeDiacritics: false })).toBe('بَحْثٌ');
    });

    it('disables Alef normalization', () => {
        expect(normalize('أحمد', { normalizeAlef: false })).toBe('أحمد');
    });

    it('applies all normalizations together', () => {
        const input = '  أَحْمَد   فِي بَحْثٍ  ';
        const result = normalize(input, {
            normalizeDigits: true,
        });
        expect(result).toBe('احمد في بحث');
    });
});

// ──────────────────────────────────────────────
// Edge cases
// ──────────────────────────────────────────────

describe('edge cases', () => {
    it('handles empty string', () => {
        expect(normalize('')).toBe('');
    });

    it('handles non-Arabic text', () => {
        expect(normalize('Hello World')).toBe('Hello World');
    });

    it('handles mixed Arabic and non-Arabic', () => {
        expect(normalize('أحمد Ahmed')).toBe('احمد Ahmed');
    });

    it('handles only whitespace', () => {
        expect(normalize('   ')).toBe('');
    });

    it('handles string with only diacritics', () => {
        expect(normalize('\u064E\u064F\u0650')).toBe('');
    });

    it('handles long text', () => {
        const input = 'بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ';
        const expected = 'بسم الله الرحمن الرحيم';
        expect(normalize(input)).toBe(expected);
    });

    it('preserves numbers and punctuation', () => {
        expect(normalize('أحمد! 123')).toBe('احمد! 123');
    });
});
