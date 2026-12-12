// test/temperature.test.js
import {
  celsiusToFahrenheit,
  fahrenheitToCelsius,
  celsiusToKelvin,
  kelvinToCelsius,
} from "../src/conversion/temperatureUtils.js";

// Physically impossible results must be rejected: either throw or return NaN,
// but never a plausible-looking number.
function rejects(fn) {
  try {
    return Number.isNaN(fn());
  } catch {
    return true;
  }
}

describe("celsiusToFahrenheit", () => {
  it.each([
    [0, 32],
    [100, 212],
    [-40, -40],
    [37, 98.6],
    [-273.15, -459.67],
  ])("converts %s °C to %s °F", (c, f) => {
    expect(celsiusToFahrenheit(c)).toBeCloseTo(f, 5);
  });

  it("handles fractional input", () => {
    expect(celsiusToFahrenheit(0.5)).toBeCloseTo(32.9, 5);
  });

  it("handles very large values", () => {
    expect(celsiusToFahrenheit(1e6)).toBeCloseTo(1800032, 3);
  });

  it("rejects temperatures below absolute zero", () => {
    expect(rejects(() => celsiusToFahrenheit(-300))).toBe(true);
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(celsiusToFahrenheit(NaN))).toBe(true);
  });
});

describe("fahrenheitToCelsius", () => {
  it.each([
    [32, 0],
    [212, 100],
    [-40, -40],
    [98.6, 37],
    [-459.67, -273.15],
  ])("converts %s °F to %s °C", (f, c) => {
    expect(fahrenheitToCelsius(f)).toBeCloseTo(c, 5);
  });

  it("handles fractional input", () => {
    expect(fahrenheitToCelsius(33.8)).toBeCloseTo(1, 5);
  });

  it("is the inverse of celsiusToFahrenheit (round trip)", () => {
    for (const c of [-100, -17.5, 0, 21.3, 100, 250]) {
      expect(fahrenheitToCelsius(celsiusToFahrenheit(c))).toBeCloseTo(c, 8);
    }
  });

  it("rejects temperatures below absolute zero", () => {
    expect(rejects(() => fahrenheitToCelsius(-500))).toBe(true);
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(fahrenheitToCelsius(NaN))).toBe(true);
  });
});

describe("celsiusToKelvin", () => {
  it.each([
    [0, 273.15],
    [100, 373.15],
    [-273.15, 0],
    [25, 298.15],
  ])("converts %s °C to %s K", (c, k) => {
    expect(celsiusToKelvin(c)).toBeCloseTo(k, 5);
  });

  it("never returns a negative Kelvin value for valid input", () => {
    expect(celsiusToKelvin(-273.15)).toBeGreaterThanOrEqual(0);
  });

  it("rejects input below absolute zero", () => {
    expect(rejects(() => celsiusToKelvin(-273.16))).toBe(true);
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(celsiusToKelvin(NaN))).toBe(true);
  });
});

describe("kelvinToCelsius", () => {
  it.each([
    [0, -273.15],
    [273.15, 0],
    [373.15, 100],
    [300, 26.85],
  ])("converts %s K to %s °C", (k, c) => {
    expect(kelvinToCelsius(k)).toBeCloseTo(c, 5);
  });

  it("is the inverse of celsiusToKelvin (round trip)", () => {
    for (const c of [-273.15, -50, 0, 36.6, 1000]) {
      expect(kelvinToCelsius(celsiusToKelvin(c))).toBeCloseTo(c, 8);
    }
  });

  it("rejects negative Kelvin", () => {
    expect(rejects(() => kelvinToCelsius(-1))).toBe(true);
  });

  it("returns NaN for NaN input", () => {
    expect(Number.isNaN(kelvinToCelsius(NaN))).toBe(true);
  });
});