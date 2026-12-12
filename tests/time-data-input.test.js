// test/time-data-input.test.js
import {
  hoursToMinutes,
  secondsToMinutes,
} from "../src/conversion/timeConversionUtils.js";
import { bytesToMB } from "../src/misc/formatUtils.js";
import { roundTo } from "../src/math/roundingUtils.js";
import { toNumber } from "../src/conversion/stringConversionUtils.js";
import { isNumber } from "../src/validation/numberValidationUtils.js";

describe("hoursToMinutes", () => {
  // Table-driven test: [hours input, expected minutes output]
  // Covers whole hours, zero, a full day, fractional hours, and negatives.
  it.each([
    [1, 60],
    [2, 120],
    [0, 0],
    [24, 1440],
    [0.5, 30],
    [1.5, 90],
    [-1, -60],
  ])("converts %s h to %s min", (h, m) => {
    // toBeCloseTo tolerates floating-point rounding errors
    expect(hoursToMinutes(h)).toBeCloseTo(m, 8);
  });

  // Large magnitudes should convert exactly (1e6 * 60 = 6e7)
  it("handles large values", () => {
    expect(hoursToMinutes(1e6)).toBe(6e7);
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(hoursToMinutes(NaN))).toBe(true);
  });
});

describe("secondsToMinutes", () => {
  // Table-driven test: [seconds input, expected minutes output]
  // Includes exact minutes, zero, fractional results, and negatives.
  it.each([
    [60, 1],
    [120, 2],
    [0, 0],
    [90, 1.5],
    [30, 0.5],
    [-60, -1],
  ])("converts %s s to %s min", (s, m) => {
    expect(secondsToMinutes(s)).toBeCloseTo(m, 8);
  });

  // Results must keep their fractional part instead of being truncated
  // or rounded to a whole number of minutes
  it("returns a fractional result rather than truncating", () => {
    expect(secondsToMinutes(1)).toBeCloseTo(1 / 60, 8);
  });

  // Cross-check between the two time functions: both paths must agree
  // on the same real-world duration
  it("is consistent with hoursToMinutes (3600 s = 1 h = 60 min)", () => {
    expect(secondsToMinutes(3600)).toBe(hoursToMinutes(1));
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(secondsToMinutes(NaN))).toBe(true);
  });
});

describe("bytesToMB", () => {
  // Zero bytes is the trivial lower boundary
  it("returns 0 for 0 bytes", () => {
    expect(bytesToMB(0)).toBe(0);
  });

  // Pins down the unit convention: 1 MB = 1024 * 1024 bytes (binary),
  // not 1,000,000 (decimal)
  it("converts 1,048,576 bytes (1 MiB) to 1 MB", () => {
    // The library's own bytesToKB uses 1024, so the binary convention is the natural one.
    expect(bytesToMB(1048576)).toBe(1);
  });

  // Multiples and fractions of 1 MiB should scale proportionally
  it("scales linearly", () => {
    expect(bytesToMB(5 * 1048576)).toBeCloseTo(5, 8);
    expect(bytesToMB(524288)).toBeCloseTo(0.5, 8);
  });

  // Very large sizes should convert without overflow or precision loss
  it("handles large sizes (1 TiB)", () => {
    expect(bytesToMB(1048576 * 1048576)).toBeCloseTo(1048576, 3);
  });

  // Guards against mixing up units: a result of 1 or more here would mean
  // the function treated 1 KiB as a full megabyte
  it("returns a value smaller than the KB-scale for 1 KiB", () => {
    // 1024 bytes is 1 KB, which must be far less than 1 MB
    expect(bytesToMB(1024)).toBeLessThan(1);
  });

  // A negative byte count is impossible: the function must either throw
  // or return NaN, but never a plausible-looking number
  it("does not return a plausible number for negative byte counts", () => {
    let result;
    try {
      result = bytesToMB(-1);
    } catch {
      // Throwing is an acceptable way to reject invalid input
      return;
    }
    // No throw: the result must be NaN
    expect(Number.isNaN(result)).toBe(true);
  });
});

describe("roundTo (display rounding)", () => {
  // Basic rounding at different precisions
  it("rounds to the requested number of decimals", () => {
    expect(roundTo(3.14159, 2)).toBe(3.14);
    expect(roundTo(2.678, 2)).toBe(2.68);
    expect(roundTo(1.23456789, 5)).toBe(1.23457);
  });

  // With 0 decimals the result is a whole number; halves round up
  it("rounds to 0 decimals", () => {
    expect(roundTo(2.5, 0)).toBe(3);
    expect(roundTo(2.4, 0)).toBe(2);
  });

  // Values that already fit the precision must not be altered
  it("leaves already-rounded values unchanged", () => {
    expect(roundTo(5.25, 2)).toBe(5.25);
    expect(roundTo(7, 2)).toBe(7);
  });

  // Negative numbers and zero must be handled correctly
  it("handles negatives and zero", () => {
    expect(roundTo(-3.14159, 2)).toBe(-3.14);
    expect(roundTo(0, 2)).toBe(0);
  });

  // Rounding should hide the tiny binary representation errors that
  // arithmetic on decimals introduces
  it("cleans up floating point noise from conversions", () => {
    // 0.1 + 0.2 = 0.30000000000000004
    expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
  });

  // A naive Math.round(n * 100) / 100 implementation fails this case,
  // so it verifies roundTo compensates for floating-point representation
  it("rounds a classic floating point edge case correctly", () => {
    // 1.005 is stored as 1.00499999999999989..., so Math.round(n * 100) / 100 gives 1.
    expect(roundTo(1.005, 2)).toBe(1.01);
  });

  // Realistic usage: round the result of a temperature conversion
  // for display purposes
  it("produces readable output for a typical conversion", () => {
    // 98.6 °F -> °C
    expect(roundTo((98.6 - 32) * (5 / 9), 1)).toBe(37);
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(roundTo(NaN, 2))).toBe(true);
  });
});

describe("toNumber (parsing the user's text input)", () => {
  // Table-driven test: [text input, expected number]
  // Covers positive, negative, zero, and surrounding whitespace (trimmed).
  it.each([
    ["42", 42],
    ["-5", -5],
    ["0", 0],
    ["  7  ", 7],
  ])("parses integer text %j as %s", (input, expected) => {
    expect(toNumber(input)).toBe(expected);
  });

  // Decimals must be preserved, not truncated like parseInt would do
  it("keeps the decimals of '3.14'", () => {
    // parseInt truncates to 3
    expect(toNumber("3.14")).toBe(3.14);
  });

  // The sign must be applied correctly to decimal values too
  it("parses negative decimals", () => {
    expect(toNumber("-0.5")).toBe(-0.5);
  });

  // Scientific notation is valid numeric input and must be fully parsed
  it("parses exponent notation '1e3' as 1000", () => {
    // parseInt stops at 'e' and returns 1
    expect(toNumber("1e3")).toBe(1000);
  });

  // Text that is not a number (letters, double signs, empty, or
  // whitespace-only) must produce NaN rather than 0 or a guess
  it.each([["abc"], ["--5"], [""], ["   "]])(
    "returns NaN for non-numeric text %j",
    (input) => {
      expect(Number.isNaN(toNumber(input))).toBe(true);
    }
  );

  // The whole string must be numeric; a valid prefix followed by junk
  // must not be accepted
  it("returns NaN when the text has trailing garbage ('12abc')", () => {
    // parseInt returns 12
    expect(Number.isNaN(toNumber("12abc"))).toBe(true);
  });

  // More than one decimal point is malformed and must be rejected
  it("returns NaN for malformed decimals ('1.2.3')", () => {
    // parseInt returns 1
    expect(Number.isNaN(toNumber("1.2.3"))).toBe(true);
  });

  // Many locales write decimals with a comma; silently reading "3,5" as 3
  // would lose data, so it must be rejected instead
  it("does not silently accept a decimal comma ('3,5')", () => {
    // parseInt returns 3, silently dropping the ',5'
    expect(Number.isNaN(toNumber("3,5"))).toBe(true);
  });

  // Missing input must not be coerced into a number (e.g. null -> 0)
  it("returns NaN for null and undefined", () => {
    expect(Number.isNaN(toNumber(null))).toBe(true);
    expect(Number.isNaN(toNumber(undefined))).toBe(true);
  });
});

describe("isNumber (validating a value before converting)", () => {
  // Valid numbers: zero, positive, negative decimal, large exponent,
  // and the largest safe integer
  it.each([[0], [5], [-1.5], [1e10], [Number.MAX_SAFE_INTEGER]])(
    "accepts %s",
    (v) => {
      expect(isNumber(v)).toBe(true);
    }
  );

  // NaN has typeof "number" but is not a usable numeric value,
  // so it must be rejected
  it("rejects NaN", () => {
    expect(isNumber(NaN)).toBe(false);
  });

  // Anything that is not a real number type must be rejected, including
  // numeric-looking strings, empty values, booleans, arrays, and objects
  it.each([["5"], ["abc"], [""], [null], [undefined], [true], [[]], [{}]])(
    "rejects non-number value %j",
    (v) => {
      expect(isNumber(v)).toBe(false);
    }
  );
});