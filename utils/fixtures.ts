import { test as base } from '@playwright/test';
import { TestLogger } from './test-logger';

/**
 * Custom fixtures with global testLogger setup/teardown
 * Automatically initializes TestLogger for each test and attaches logs to Allure
 */
type TestFixtures = {
  testLogger: TestLogger;
};

export const test = base.extend<TestFixtures>({
  testLogger: async ({}, use, testInfo) => {
    // Get test name from testInfo
    const testName = testInfo.title || 'test';
    
    // Create and initialize TestLogger
    const testLogger = new TestLogger(testName);
    testLogger.info(`Test started: ${testName}`);
    
    try {
      // Provide testLogger to the test
      await use(testLogger);
    } finally {
      // Automatically attach logs to Allure after test completes
      await testLogger.attachToAllure();
      testLogger.info(`Test completed: ${testName}`);
    }
  }
});

export { expect } from '@playwright/test';
