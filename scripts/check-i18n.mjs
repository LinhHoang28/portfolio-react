import { translations } from '../src/i18n/translations.js';

function collectKeys(obj, prefix = '') {
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const full = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      keys.push(...collectKeys(v, full));
    } else {
      keys.push(full);
    }
  }
  return keys;
}

const viKeys = new Set(collectKeys(translations.vi));
const enKeys = new Set(collectKeys(translations.en));

const missingInEn = [...viKeys].filter((k) => !enKeys.has(k));
const extraInEn = [...enKeys].filter((k) => !viKeys.has(k));

if (missingInEn.length > 0 || extraInEn.length > 0) {
  console.error('i18n key mismatch:', { missingInEn, extraInEn });
  process.exit(1);
}

console.log(`i18n OK: ${viKeys.size} keys matched between vi and en.`);
