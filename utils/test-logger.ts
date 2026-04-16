import logger from './logger';
import { attachTextToAllure } from './allure-logger';

/**
 * TestLogger - Unified logging interface for Playwright tests
 * Provides seamless integration with Winston logging and Allure reports
 */
export class TestLogger {
  private logs: string[] = [];
  private testName: string;

  constructor(testName: string) {
    this.testName = testName;
  }

  /**
   * Log info message
   */
  info(message: string, data?: any): void {
    const logMessage = data ? `${message} | ${JSON.stringify(data)}` : message;
    this.logs.push(`[INFO] ${logMessage}`);
    logger.info(`${this.testName}: ${logMessage}`);
  }

  /**
   * Log warning message
   */
  warn(message: string, data?: any): void {
    const logMessage = data ? `${message} | ${JSON.stringify(data)}` : message;
    this.logs.push(`[WARN] ${logMessage}`);
    logger.warn(`${this.testName}: ${logMessage}`);
  }

  /**
   * Log error message
   */
  error(message: string, error?: Error): void {
    const errorStr = error ? error.toString() : 'Unknown error';
    const logMessage = `${message} | ${errorStr}`;
    this.logs.push(`[ERROR] ${logMessage}`);
    logger.error(`${this.testName}: ${logMessage}`);
  }

  /**
   * Log a test step
   */
  step(stepName: string): void {
    this.logs.push(`[STEP] ${stepName}`);
    logger.info(`${this.testName}: ➤ ${stepName}`);
  }

  /**
   * Log page navigation
   */
  async navigation(pageName: string, url: string): Promise<void> {
    const logMessage = `🔗 ${pageName} | ${url}`;
    this.logs.push(`[NAVIGATION] ${logMessage}`);
    logger.info(`${this.testName}: ${logMessage}`);
  }

  /**
   * Log element interaction (click, fill, etc)
   */
  async elementInteraction(
    action: string,
    selector?: string,
    value?: string
  ): Promise<void> {
    let logMessage = `🖱️ ${action}`;
    if (selector) {
      logMessage += ` | ${selector}`;
    }
    if (value) {
      logMessage += ` | ${value}`;
    }
    
    this.logs.push(`[INTERACTION] ${logMessage}`);
    logger.info(`${this.testName}: ${logMessage}`);
  }

  /**
   * Log assertion/validation
   */
  async assertion(
    description: string,
    result: boolean,
    expected?: any,
    actual?: any
  ): Promise<void> {
    const status = result ? '✓' : '✗';
    let logMessage = `${status} ${description}`;
    if (expected !== undefined) {
      logMessage += ` | Expected: ${expected}`;
    }
    if (actual !== undefined) {
      logMessage += ` | Actual: ${actual}`;
    }
    
    this.logs.push(`[ASSERTION] ${logMessage}`);
    logger.info(`${this.testName}: ${logMessage}`);
  }

  /**
   * Log data validation
   */
  async dataValidation(description: string, data: any): Promise<void> {
    const logMessage = `📊 ${description} | ${JSON.stringify(data)}`;
    this.logs.push(`[DATA] ${logMessage}`);
    logger.info(`${this.testName}: ${logMessage}`);
  }

  /**
   * Attach all collected logs to Allure report
   */
  async attachToAllure(): Promise<void> {
    const logContent = this.logs.join('\n');
    const attachmentName = `${this.testName}-logs`;
    
    try {
      await attachTextToAllure(attachmentName, logContent);
      logger.info(`${this.testName}: Logs attached to Allure report`);
    } catch (error) {
      logger.error(`${this.testName}: Failed to attach logs to Allure`, error as Error);
    }
  }
}
