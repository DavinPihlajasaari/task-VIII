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
  it.each([
    [1, 60],
    [2, 120],
    [0, 0],
    [24, 1440],
    [0.5, 30],
    [1.5, 90],
    [-1, -60],
  ])("converts %s h to %s min", (h, m) => {
    expect(hoursToMinutes(h)).toBeCloseTo(m, 8);
  });

  it("handles large values", () => {
    expect(hoursToMinutes(1e6)).toBe(6e7);
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(hoursToMinutes(NaN))).toBe(true);
  });
});

describe("secondsToMinutes", () => {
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

  it("returns a fractional result rather than truncating", () => {
    expect(secondsToMinutes(1)).toBeCloseTo(1 / 60, 8);
  });

  it("is consistent with hoursToMinutes (3600 s = 1 h = 60 min)", () => {
    expect(secondsToMinutes(3600)).toBe(hoursToMinutes(1));
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(secondsToMinutes(NaN))).toBe(true);
  });
});

describe("bytesToMB", () => {
  it("returns 0 for 0 bytes", () => {
    expect(bytesToMB(0)).toBe(0);
  });

  it("converts 1,048,576 bytes (1 MiB) to 1 MB", () => {
    // The library's own bytesToKB uses 1024, so the binary convention is the natural one.
    expect(bytesToMB(1048576)).toBe(1);
  });

  it("scales linearly", () => {
    expect(bytesToMB(5 * 1048576)).toBeCloseTo(5, 8);
    expect(bytesToMB(524288)).toBeCloseTo(0.5, 8);
  });

  it("handles large sizes (1 TiB)", () => {
    expect(bytesToMB(1048576 * 1048576)).toBeCloseTo(1048576, 3);
  });

  it("returns a value smaller than the KB-scale for 1 KiB", () => {
    // 1024 bytes is 1 KB, which must be far less than 1 MB
    expect(bytesToMB(1024)).toBeLessThan(1);
  });

  it("does not return a plausible number for negative byte counts", () => {
    let result;
    try {
      result = bytesToMB(-1);
    } catch {
      return;
    }
    expect(Number.isNaN(result)).toBe(true);
  });
});

describe("roundTo (display rounding)", () => {
  it("rounds to the requested number of decimals", () => {
    expect(roundTo(3.14159, 2)).toBe(3.14);
    expect(roundTo(2.678, 2)).toBe(2.68);
    expect(roundTo(1.23456789, 5)).toBe(1.23457);
  });

  it("rounds to 0 decimals", () => {
    expect(roundTo(2.5, 0)).toBe(3);
    expect(roundTo(2.4, 0)).toBe(2);
  });

  it("leaves already-rounded values unchanged", () => {
    expect(roundTo(5.25, 2)).toBe(5.25);
    expect(roundTo(7, 2)).toBe(7);
  });

  it("handles negatives and zero", () => {
    expect(roundTo(-3.14159, 2)).toBe(-3.14);
    expect(roundTo(0, 2)).toBe(0);
  });

  it("cleans up floating point noise from conversions", () => {
    // 0.1 + 0.2 = 0.30000000000000004
    expect(roundTo(0.1 + 0.2, 2)).toBe(0.3);
  });

  it("rounds a classic floating point edge case correctly", () => {
    // 1.005 is stored as 1.00499999999999989..., so Math.round(n * 100) / 100 gives 1.
    expect(roundTo(1.005, 2)).toBe(1.01);
  });

  it("produces readable output for a typical conversion", () => {
    // 98.6 °F -> °C
    expect(roundTo((98.6 - 32) * (5 / 9), 1)).toBe(37);
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(roundTo(NaN, 2))).toBe(true);
  });
});

describe("toNumber (parsing the user's text input)", () => {
  it.each([
    ["42", 42],
    ["-5", -5],
    ["0", 0],
    ["  7  ", 7],
  ])("parses integer text %j as %s", (input, expected) => {
    expect(toNumber(input)).toBe(expected);
  });

  it("keeps the decimals of '3.14'", () => {
    // parseInt truncates to 3
    expect(toNumber("3.14")).toBe(3.14);
  });

  it("parses negative decimals", () => {
    expect(toNumber("-0.5")).toBe(-0.5);
  });

  it("parses exponent notation '1e3' as 1000", () => {
    // parseInt stops at 'e' and returns 1
    expect(toNumber("1e3")).toBe(1000);
  });

  it.each([["abc"], ["--5"], [""], ["   "]])(
    "returns NaN for non-numeric text %j",
    (input) => {
      expect(Number.isNaN(toNumber(input))).toBe(true);
    }
  );

  it("returns NaN when the text has trailing garbage ('12abc')", () => {
    // parseInt returns 12
    expect(Number.isNaN(toNumber("12abc"))).toBe(true);
  });

  it("returns NaN for malformed decimals ('1.2.3')", () => {
    // parseInt returns 1
    expect(Number.isNaN(toNumber("1.2.3"))).toBe(true);
  });

  it("does not silently accept a decimal comma ('3,5')", () => {
    // parseInt returns 3, silently dropping the ',5'
    expect(Number.isNaN(toNumber("3,5"))).toBe(true);
  });

  it("returns NaN for null and undefined", () => {
    expect(Number.isNaN(toNumber(null))).toBe(true);
    expect(Number.isNaN(toNumber(undefined))).toBe(true);
  });
});

describe("isNumber (validating a value before converting)", () => {
  it.each([[0], [5], [-1.5], [1e10], [Number.MAX_SAFE_INTEGER]])(
    "accepts %s",
    (v) => {
      expect(isNumber(v)).toBe(true);
    }
  );

  it("rejects NaN", () => {
    expect(isNumber(NaN)).toBe(false);
  });

  it.each([["5"], ["abc"], [""], [null], [undefined], [true], [[]], [{}]])(
    "rejects non-number value %j",
    (v) => {
      expect(isNumber(v)).toBe(false);
    }
  );
});