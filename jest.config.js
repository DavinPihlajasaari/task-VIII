// jest.config.js
export default {
  testMatch: ["**/tests/**/*.test.js"],
  transform: {},
  collectCoverageFrom: ["src/**/*.js"],
  coverageReporters: ["text", "lcov"],
};