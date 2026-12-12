import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    include: ["test/test-*.js"],
    setupFiles: ["test/setup.js"],
    exclude: ["test/fixtures/**"],
    // The suites share temp directories under test/fixtures, so run them
    // sequentially the way mocha did.
    fileParallelism: false,
    coverage: {
      provider: "v8",
      include: ["*.js", "lib/**/*.js", "scripts/**/*.js"],
      exclude: [
        "test/**",
        "scripts/runAzureFixture.js",
        "*.config.js",
        "*.config.mjs",
      ],
      thresholds: {
        lines: 60,
        functions: 60,
        branches: 50,
        statements: 60,
      },
    },
  },
});
