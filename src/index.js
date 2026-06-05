const CPF_LENGTH = 11;

/**
 * Remove all non-digit characters from a CPF-like value.
 *
 * @param {string | number | null | undefined} value
 * @returns {string}
 */
export function cleanCpf(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).replace(/\D/g, "");
}

/**
 * Checks whether a CPF is structurally valid.
 *
 * Accepts formatted values such as "123.456.789-09" and unformatted values
 * such as "12345678909".
 *
 * @param {string | number | null | undefined} value
 * @returns {boolean}
 */
export function isValidCpf(value) {
  const cpf = cleanCpf(value);

  if (cpf.length !== CPF_LENGTH || /^(\d)\1{10}$/.test(cpf)) {
    return false;
  }

  const firstDigit = calculateCheckDigit(cpf.slice(0, 9));
  const secondDigit = calculateCheckDigit(cpf.slice(0, 9) + firstDigit);

  return cpf.endsWith(`${firstDigit}${secondDigit}`);
}

/**
 * Alias in Portuguese for isValidCpf.
 *
 * @param {string | number | null | undefined} value
 * @returns {boolean}
 */
export function validarCpf(value) {
  return isValidCpf(value);
}

/**
 * Formats a CPF with punctuation.
 *
 * @param {string | number | null | undefined} value
 * @returns {string}
 */
export function formatCpf(value) {
  const cpf = cleanCpf(value);

  if (cpf.length !== CPF_LENGTH) {
    throw new Error("CPF must contain exactly 11 digits.");
  }

  return `${cpf.slice(0, 3)}.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9)}`;
}

function calculateCheckDigit(base) {
  const sum = base
    .split("")
    .reduce((total, digit, index) => total + Number(digit) * (base.length + 1 - index), 0);

  const remainder = sum % 11;

  return remainder < 2 ? 0 : 11 - remainder;
}
