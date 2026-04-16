/**
 * Common logging helpers for specific test scenarios
 */

import { TestLogger } from './test-logger';

/**
 * Helper to log page navigations with full details
 */
export async function logNavigation(
  testLogger: TestLogger,
  pageName: string,
  url: string
): Promise<void> {
  await testLogger.navigation(`Navigate to ${pageName}`, url);
}

/**
 * Helper to log and perform element clicks
 */
export async function logElementClick(
  testLogger: TestLogger,
  elementName: string,
  element: any
): Promise<void> {
  await testLogger.elementInteraction('Click', elementName);
  await element.click();
  testLogger.info(`Successfully clicked ${elementName}`);
}

/**
 * Helper to log and fill form inputs
 */
export async function logFormInput(
  testLogger: TestLogger,
  fieldName: string,
  element: any,
  value: string
): Promise<void> {
  await testLogger.elementInteraction('Fill input field', fieldName, value);
  await element.fill(value);
  testLogger.info(`Filled ${fieldName} with value`);
}

/**
 * Helper to log and validate element visibility
 */
export async function logElementVisibility(
  testLogger: TestLogger,
  elementName: string,
  element: any,
  shouldBeVisible: boolean = true
): Promise<boolean> {
  const isVisible = await element.isVisible();
  const expectedState = shouldBeVisible ? 'visible' : 'hidden';
  await testLogger.assertion(
    `${elementName} is ${expectedState}`,
    isVisible === shouldBeVisible,
    expectedState,
    isVisible ? 'visible' : 'hidden'
  );
  return isVisible;
}

/**
 * Helper to log and validate element count
 */
export async function logElementCount(
  testLogger: TestLogger,
  elementName: string,
  elements: any,
  expectedCount?: number
): Promise<number> {
  const count = await elements.count();
  await testLogger.dataValidation(`${elementName} count`, { count, expected: expectedCount });

  if (expectedCount !== undefined) {
    await testLogger.assertion(
      `${elementName} count matches expected`,
      count === expectedCount,
      expectedCount,
      count
    );
  }
  return count;
}

/**
 * Helper to log and collect text from multiple elements
 */
export async function logElementTexts(
  testLogger: TestLogger,
  elementName: string,
  elements: any
): Promise<string[]> {
  const count = await elements.count();
  const texts: string[] = [];

  for (let i = 0; i < count; i++) {
    const text = await elements.nth(i).textContent();
    texts.push(text || '');
  }

  await testLogger.dataValidation(`${elementName} texts`, {
    count: texts.length,
    sample: texts.length > 0 ? texts[0] : 'N/A'
  });

  return texts;
}

/**
 * Helper to log API-like operations
 */
export async function logApiCall(
  testLogger: TestLogger,
  method: string,
  endpoint: string,
  statusCode?: number,
  responseData?: any
): Promise<void> {
  testLogger.info(`API Call: ${method} ${endpoint}`);

  if (statusCode) {
    const success = statusCode >= 200 && statusCode < 300;
    await testLogger.assertion(
      'API response status',
      success,
      'success (2xx)',
      `${statusCode}`
    );
  }

  if (responseData) {
    await testLogger.dataValidation('API Response', responseData);
  }
}

/**
 * Helper to log comparison assertions
 */
export async function logComparison(
  testLogger: TestLogger,
  comparisonName: string,
  expected: any,
  actual: any,
  isEqual: boolean
): Promise<void> {
  await testLogger.assertion(
    `${comparisonName}`,
    isEqual,
    expected,
    actual
  );
}

/**
 * Helper to log performance metrics
 */
export async function logPerformanceMetric(
  testLogger: TestLogger,
  metricName: string,
  value: number,
  unit: string = 'ms'
): Promise<void> {
  testLogger.info(`Performance: ${metricName} = ${value}${unit}`);
  await testLogger.dataValidation('Performance metric', {
    name: metricName,
    value,
    unit
  });
}

/**
 * Helper to log network interception details
 */
export async function logNetworkEvent(
  testLogger: TestLogger,
  eventType: 'request' | 'response',
  url: string,
  data?: any
): Promise<void> {
  const icon = eventType === 'request' ? '📤' : '📥';
  testLogger.info(`${icon} Network ${eventType}: ${url}`);

  if (data) {
    await testLogger.dataValidation(`Network ${eventType}`, data);
  }
}

/**
 * Helper to log database operations
 */
export async function logDatabaseOperation(
  testLogger: TestLogger,
  operation: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE',
  table: string,
  data?: any
): Promise<void> {
  testLogger.info(`Database: ${operation} on table "${table}"`);

  if (data) {
    await testLogger.dataValidation(`${operation} data`, data);
  }
}

/**
 * Helper to log timeout with details
 */
export async function logTimeout(
  testLogger: TestLogger,
  action: string,
  timeoutMs: number
): Promise<void> {
  await testLogger.warn(`Timeout waiting for: ${action}`, {
    timeout: timeoutMs,
    unit: 'ms'
  });
}

/**
 * Helper to log test fixture setup/teardown
 */
export async function logFixtureOperation(
  testLogger: TestLogger,
  operation: 'setup' | 'teardown',
  fixtureName: string,
  details?: any
): Promise<void> {
  const icon = operation === 'setup' ? '🔧' : '🧹';
  testLogger.info(`${icon} Fixture ${operation}: ${fixtureName}`);

  if (details) {
    await testLogger.dataValidation(`Fixture ${fixtureName}`, details);
  }
}

/**
 * Helper to create a complete test section log
 /**
 * Helper to log a test section with the simplified step method
 */
export async function logTestSection(
  testLogger: TestLogger,
  sectionName: string,
  executeFn: () => Promise<void>
): Promise<void> {
  testLogger.step(sectionName);
  await executeFn();
}
