import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { cleanCpf, formatCpf, isValidCpf, validarCpf } from "../src/index.js";

describe("cleanCpf", () => {
  it("removes punctuation and other non-digit characters", () => {
    assert.equal(cleanCpf("123.456.789-09"), "12345678909");
    assert.equal(cleanCpf("CPF: 123 456 789 09"), "12345678909");
  });

  it("handles nullish values", () => {
    assert.equal(cleanCpf(null), "");
    assert.equal(cleanCpf(undefined), "");
  });
});

describe("isValidCpf", () => {
  it("accepts valid CPFs with or without punctuation", () => {
    assert.equal(isValidCpf("529.982.247-25"), true);
    assert.equal(isValidCpf("11144477735"), true);
  });

  it("rejects invalid check digits", () => {
    assert.equal(isValidCpf("529.982.247-24"), false);
    assert.equal(isValidCpf("11144477734"), false);
  });

  it("rejects repeated digit sequences", () => {
    assert.equal(isValidCpf("000.000.000-00"), false);
    assert.equal(isValidCpf("11111111111"), false);
  });

  it("rejects values with an invalid number of digits", () => {
    assert.equal(isValidCpf("123"), false);
    assert.equal(isValidCpf("123456789012"), false);
  });
});

describe("validarCpf", () => {
  it("is a Portuguese alias for isValidCpf", () => {
    assert.equal(validarCpf("529.982.247-25"), true);
    assert.equal(validarCpf("529.982.247-24"), false);
  });
});

describe("formatCpf", () => {
  it("formats an unformatted CPF", () => {
    assert.equal(formatCpf("52998224725"), "529.982.247-25");
  });

  it("formats a value after cleaning punctuation", () => {
    assert.equal(formatCpf("529 982 247 25"), "529.982.247-25");
  });

  it("throws when the input does not contain 11 digits", () => {
    assert.throws(() => formatCpf("123"), /exactly 11 digits/);
  });
});
