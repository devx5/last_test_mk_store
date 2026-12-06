import { DEFAULT_CONFIG, STORAGE_KEY } from './ReviewConfig';

const ALLOWED_KEYS = Object.keys(DEFAULT_CONFIG);

const MAX_FIELD_LENGTHS = Object.freeze({
  brandName: 80,
  tagline: 240,
  googleReviewUrl: 500,
  discountCode: 40,
  discountNote: 160,
  whatsappNumber: 25,
  storeUrl: 500,
  instagramUrl: 500,
  tiktokUrl: 500,
  facebookUrl: 500,
});

function sanitizeFieldValue(key, value) {
  if (typeof value !== 'string') return '';
  const maxLen = MAX_FIELD_LENGTHS[key] ?? 300;
  return value.trim().slice(0, maxLen);
}

export function sanitizeExternalUrl(rawUrl, fallbackUrl = '#') {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed || /\s/.test(trimmed)) return fallbackUrl;

  const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed);
  const candidate = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (
      parsed.protocol === 'https:' &&
      parsed.hostname &&
      parsed.hostname.includes('.')
    ) {
      return parsed.href;
    }
    return fallbackUrl;
  } catch {
    return fallbackUrl;
  }
}

export function buildWhatsAppLink(phoneNumber, messageText = '') {
  let digits = String(phoneNumber || '').replace(/\D/g, '');
  if (!digits) return '';

  if (digits.length === 11 && digits.startsWith('01')) {
    digits = `2${digits}`;
  }

  if (digits.length < 7 || digits.length > 15) return '';

  const safeMessage = String(messageText || '').trim().slice(0, 1000);
  const baseUrl = `https://wa.me/${digits}`;
  return safeMessage
    ? `${baseUrl}?text=${encodeURIComponent(safeMessage)}`
    : baseUrl;
}

export async function copyToClipboard(text) {
  const safeText = String(text ?? '').slice(0, 1000);
  if (!safeText) return false;

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(safeText);
      return true;
    } catch {
      // الانتقال للطريقة الاحتياطية عند تعذر الوصول للحافظة مباشرة
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = safeText;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const succeeded = document.execCommand('copy');
    document.body.removeChild(textarea);
    return Boolean(succeeded);
  } catch {
    return false;
  }
}

export function loadSavedConfig() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_CONFIG };
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...DEFAULT_CONFIG };
    }

    const safePatch = {};
    for (const key of ALLOWED_KEYS) {
      if (typeof parsed[key] === 'string') {
        safePatch[key] = sanitizeFieldValue(key, parsed[key]);
      }
    }

    return { ...DEFAULT_CONFIG, ...safePatch };
  } catch {
    return { ...DEFAULT_CONFIG };
  }
}

export function persistConfig(config) {
  try {
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
      return false;
    }

    const cleanConfig = { ...DEFAULT_CONFIG };
    for (const key of ALLOWED_KEYS) {
      if (typeof config[key] === 'string') {
        cleanConfig[key] = sanitizeFieldValue(key, config[key]);
      }
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanConfig));
    return true;
  } catch {
    return false;
  }
}