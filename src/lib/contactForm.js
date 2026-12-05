const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactField(field, value) {
  const clean = typeof value === 'string' ? value.trim() : '';
  if (field === 'name' && !clean) {
    return 'errors.nameRequired';
  }
  if (field === 'email' && !EMAIL_RE.test(clean)) {
    return 'errors.emailInvalid';
  }
  if (field === 'message' && clean.length < 10) {
    return 'errors.messageTooShort';
  }
  return undefined;
}

export function validateContactForm(form) {
  const errors = {};
  for (const field of ['name', 'email', 'message']) {
    const key = validateContactField(field, form[field]);
    if (key) errors[field] = key;
  }

  return {
    errors,
    payload:
      Object.keys(errors).length === 0
        ? {
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
          }
        : null,
  };
}

export function buildMailtoHref(payload, recipientEmail) {
  const cleanRecipient = recipientEmail?.trim();
  if (!payload || !cleanRecipient) return '';
  return `mailto:${encodeURIComponent(cleanRecipient)}?subject=${encodeURIComponent(
    `[Portfolio] Contact from ${payload.name}`,
  )}&body=${encodeURIComponent(
    `${payload.name} (${payload.email})\n\n${payload.message}`,
  )}`;
}
