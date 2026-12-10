// Спільна перевірка контакту для форм заявки:
// або e-mail, або номер із мінімум 9 цифр (дозволені пробіли, +, дужки й дефіс).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isContact = (v: string) =>
  EMAIL_RE.test(v) || (v.replace(/\D/g, "").length >= 9 && /^[+\d\s()-]+$/.test(v));
