// test/temperature.test.js
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  kelvinToCelsius,
} from "../src/conversion/temperatureUtils.js";

// Helper: checks that a conversion rejects a physically impossible input.
// Accepts either behavior (throwing an error or returning NaN), but fails
// if the function returns a plausible-looking number instead.
function rejects(fn) {
  try {
    // No throw: the result must be NaN to count as a rejection
    return Number.isNaN(fn());
  } catch {
    // Throwing is also an acceptable way to reject invalid input
    return true;
  }
}

describe("celsiusToFahrenheit", () => {
  // Table-driven test: [celsius input, expected fahrenheit output]
  // Covers the freezing point, boiling point, the scale crossover (-40),
  // normal body temperature, and absolute zero.
  it.each([
    [0, 32],
    [100, 212],
    [-40, -40],
    [37, 98.6],
    [-273.15, -459.67],
  ])("converts %s °C to %s °F", (c, f) => {
    // toBeCloseTo with 5 digits tolerates floating-point rounding errors
    expect(celsiusToFahrenheit(c)).toBeCloseTo(f, 5);
  });

  // Non-integer input should convert correctly
  it("handles fractional input", () => {
    expect(celsiusToFahrenheit(0.5)).toBeCloseTo(32.9, 5);
  });

  // Large magnitudes should not lose accuracy or overflow
  it("handles very large values", () => {
    expect(celsiusToFahrenheit(1e6)).toBeCloseTo(1800032, 3);
  });

  // -300 °C is below absolute zero (-273.15 °C), so it must be rejected
  it("rejects temperatures below absolute zero", () => {
    expect(rejects(() => celsiusToFahrenheit(-300))).toBe(true);
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(celsiusToFahrenheit(NaN))).toBe(true);
  });
});

describe("fahrenheitToCelsius", () => {
  // Table-driven test: [fahrenheit input, expected celsius output]
  // Mirrors the Celsius-to-Fahrenheit cases in the opposite direction.
  it.each([
    [32, 0],
    [212, 100],
    [-40, -40],
    [98.6, 37],
    [-459.67, -273.15],
  ])("converts %s °F to %s °C", (f, c) => {
    expect(fahrenheitToCelsius(f)).toBeCloseTo(c, 5);
  });

  // Non-integer input should convert correctly (33.8 °F = 1 °C)
  it("handles fractional input", () => {
    expect(fahrenheitToCelsius(33.8)).toBeCloseTo(1, 5);
  });

  // Converting C -> F -> C should return the original value,
  // verifying the two functions are true inverses of each other
  it("is the inverse of celsiusToFahrenheit (round trip)", () => {
    for (const c of [-100, -17.5, 0, 21.3, 100, 250]) {
      expect(fahrenheitToCelsius(celsiusToFahrenheit(c))).toBeCloseTo(c, 8);
    }
  });

  // -500 °F is below absolute zero (-459.67 °F), so it must be rejected
  it("rejects temperatures below absolute zero", () => {
    expect(rejects(() => fahrenheitToCelsius(-500))).toBe(true);
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(fahrenheitToCelsius(NaN))).toBe(true);
  });
});

describe("celsiusToKelvin", () => {
  // Table-driven test: [celsius input, expected kelvin output]
  // Includes absolute zero (-273.15 °C = 0 K) as the lower boundary.
  it.each([
    [0, 273.15],
    [100, 373.15],
    [-273.15, 0],
    [25, 298.15],
  ])("converts %s °C to %s K", (c, k) => {
    expect(celsiusToKelvin(c)).toBeCloseTo(k, 5);
  });

  // At the absolute-zero boundary the result must be exactly 0 or above,
  // never a tiny negative value caused by floating-point error
  it("never returns a negative Kelvin value for valid input", () => {
    expect(celsiusToKelvin(-273.15)).toBeGreaterThanOrEqual(0);
  });

  // Just below absolute zero (-273.16 °C) is physically impossible
  it("rejects input below absolute zero", () => {
    expect(rejects(() => celsiusToKelvin(-273.16))).toBe(true);
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(celsiusToKelvin(NaN))).toBe(true);
  });
});

describe("kelvinToCelsius", () => {
  // Table-driven test: [kelvin input, expected celsius output]
  // Starts at 0 K (absolute zero) and includes the freezing/boiling points.
  it.each([
    [0, -273.15],
    [273.15, 0],
    [373.15, 100],
    [300, 26.85],
  ])("converts %s K to %s °C", (k, c) => {
    expect(kelvinToCelsius(k)).toBeCloseTo(c, 5);
  });

  // Converting C -> K -> C should return the original value,
  // including the absolute-zero edge case (-273.15) and a large value (1000)
  it("is the inverse of celsiusToKelvin (round trip)", () => {
    for (const c of [-273.15, -50, 0, 36.6, 1000]) {
      expect(kelvinToCelsius(celsiusToKelvin(c))).toBeCloseTo(c, 8);
    }
  });

  // The Kelvin scale has no negative values, so -1 K must be rejected
  it("rejects negative Kelvin", () => {
    expect(rejects(() => kelvinToCelsius(-1))).toBe(true);
  });

  // Invalid (NaN) input should propagate as NaN rather than a number
  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(kelvinToCelsius(NaN))).toBe(true);
  });
});