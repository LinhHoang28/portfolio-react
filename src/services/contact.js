import { buildMailtoHref } from '../lib/contactForm';

const COOLDOWN_MS = 30 * 1000;
const REQUEST_TIMEOUT_MS = 10 * 1000;
const LAST_SENT_KEY = 'contact:lastSentAt';

export class ContactError extends Error {
  constructor(errorKey, vars = {}) {
    super(errorKey);
    this.errorKey = errorKey;
    this.vars = vars;
  }
}

export function getRemainingCooldownSeconds() {
  try {
    const raw = localStorage.getItem(LAST_SENT_KEY);
    const lastSent = raw ? Number(raw) : 0;
    if (!Number.isFinite(lastSent) || lastSent <= 0) return 0;
    const diff = Date.now() - lastSent;
    return diff < COOLDOWN_MS ? Math.ceil((COOLDOWN_MS - diff) / 1000) : 0;
  } catch {
    return 0;
  }
}

function markSentNow() {
  try {
    localStorage.setItem(LAST_SENT_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors
  }
}

export async function sendContactMessage(
  payload,
  { fallbackEmail = '', honeypot = '', signal } = {},
) {
  if (honeypot.trim()) {
    throw new ContactError('errors.invalidRequest');
  }

  const remaining = getRemainingCooldownSeconds();
  if (remaining > 0) {
    throw new ContactError('errors.cooldown', { seconds: remaining });
  }

  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();
  const targetEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || fallbackEmail?.trim();

  if (endpoint) {
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new ContactError('errors.offline');
    }

    const controller = new AbortController();
    let timedOut = false;
    const timeoutId = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, REQUEST_TIMEOUT_MS);

    const onParentAbort = () => controller.abort(signal?.reason);
    if (signal) {
      if (signal.aborted) {
        clearTimeout(timeoutId);
        throw signal.reason ?? new DOMException('Aborted', 'AbortError');
      }
      signal.addEventListener('abort', onParentAbort, { once: true });
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new ContactError('errors.httpError', { status: res.status });
      }
      markSentNow();
      return { mode: 'endpoint', mailtoHref: '' };
    } catch (err) {
      if (err instanceof ContactError) throw err;
      if (signal?.aborted) throw err;
      if (timedOut) {
        throw new ContactError('errors.timeout');
      }
      if (typeof navigator !== 'undefined' && navigator.onLine === false) {
        throw new ContactError('errors.offline');
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
      signal?.removeEventListener('abort', onParentAbort);
    }
  }

  if (targetEmail) {
    markSentNow();
    return {
      mode: 'mailto',
      mailtoHref: buildMailtoHref(payload, targetEmail),
      targetEmail,
    };
  }

  return { mode: 'unconfigured', mailtoHref: '' };
}
