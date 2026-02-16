# arabic-normalizer

A lightweight, zero-dependency TypeScript library for **normalizing Arabic text**. Perfect for search engines, NLP pipelines, data cleaning, and any application that needs to process Arabic input consistently.

## ✨ Features

| Feature | Example | Default |
|---|---|---|
| **Remove Diacritics** (tashkeel) | `بَحْثٌ` → `بحث` | ✅ On |
| **Normalize Alef** variants | `أحمد` → `احمد` | ✅ On |
| **Trim & Collapse** whitespace | `  أحمد   بحث  ` → `احمد بحث` | ✅ On |
| **Normalize Digits** (Indic → Western) | `١٢٣` → `123` | ⬜ Off |

## 📦 Installation

Install directly from GitHub:

```bash
npm install github:<your-username>/ArabicNormalizationLibrary
```

Or clone and link locally:

```bash
git clone https://github.com/<your-username>/ArabicNormalizationLibrary.git
cd ArabicNormalizationLibrary
npm install
npm run build
```

Then in your project:

```bash
npm install ../path/to/ArabicNormalizationLibrary
```

## 🚀 Quick Start

```ts
import { normalize } from 'arabic-normalizer';

// Default normalization (covers the most common cases)
normalize('أَحْمَد');       // → 'احمد'
normalize('بَحْثٌ');        // → 'بحث'
normalize('  أحمد   بحث  '); // → 'احمد بحث'
```

## ⚙️ Options

Pass an options object to control exactly which normalizations to apply:

```ts
import { normalize } from 'arabic-normalizer';

// Enable digit conversion
normalize('عام ٢٠٢٥', { normalizeDigits: true });
// → 'عام 2025'

// Disable specific steps
normalize('بَحْثٌ', { removeDiacritics: false });
// → 'بَحْثٌ'
```

### All Options

| Option | Type | Default | Description |
|---|---|---|---|
| `removeDiacritics` | `boolean` | `true` | Remove all tashkeel marks (فتحة، ضمة، كسرة، شدة، سكون، تنوين) |
| `normalizeAlef` | `boolean` | `true` | Map أ إ آ ٱ → ا |
| `trimAndCollapse` | `boolean` | `true` | Trim edges and collapse internal whitespace |
| `normalizeDigits` | `boolean` | `false` | Map ٠-٩ → 0-9 |

## 🔧 Individual Functions

For fine-grained control, import individual functions:

```ts
import {
  removeDiacritics,
  normalizeAlef,
  normalizeDigits,
  trimAndCollapse,
} from 'arabic-normalizer';

// Use them independently
const cleaned = removeDiacritics('بَحْثٌ');  // → 'بحث'
const unified = normalizeAlef('أحمد');        // → 'احمد'
```

## 🔍 Use Case: Search Engine Normalization

```ts
import { normalize } from 'arabic-normalizer';

function buildSearchIndex(documents: string[]): Map<string, number[]> {
  const index = new Map<string, number[]>();

  documents.forEach((doc, docId) => {
    const words = normalize(doc).split(' ');
    for (const word of words) {
      if (!index.has(word)) index.set(word, []);
      index.get(word)!.push(docId);
    }
  });

  return index;
}

function search(query: string, index: Map<string, number[]>): number[] {
  const normalizedQuery = normalize(query);
  return index.get(normalizedQuery) ?? [];
}

// Now "أحمد", "أَحْمَد", "احمد" all match the same index entry!
```

## 🧪 Running Tests

```bash
npm test
```

## 📄 License

MIT
