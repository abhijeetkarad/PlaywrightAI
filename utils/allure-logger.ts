import { test } from '@playwright/test';
import fs from 'fs';
import path from 'path';

/**
 * Attach logs to Allure report
 */
export async function attachLogsToAllure(testName: string): Promise<void> {
  const logsDir = path.resolve(__dirname, '../logs');
  const combinedLogPath = path.join(logsDir, 'combined.log');

  if (fs.existsSync(combinedLogPath)) {
    const logContent = fs.readFileSync(combinedLogPath, 'utf-8');
    await test.info().attach(`logs-${testName}`, {
      body: logContent,
      contentType: 'text/plain'
    });
  }
}

/**
 * Log a step to both console and file, and to Allure
 */
export async function logStep(stepName: string, details?: string): Promise<void> {
  const message = details ? `${stepName}: ${details}` : stepName;
  
  // Attach to Allure as a step
  await test.step(stepName, async () => {
    console.log(`✓ Step: ${message}`);
  });
}

/**
 * Attach a log file to Allure report
 */
export async function attachFileToAllure(filePath: string, name: string, contentType: string = 'text/plain'): Promise<void> {
  if (fs.existsSync(filePath)) {
    const fileContent = fs.readFileSync(filePath);
    await test.info().attach(name, {
      body: fileContent,
      contentType
    });
  }
}

/**
 * Attach text content to Allure report
 */
export async function attachTextToAllure(name: string, content: string): Promise<void> {
  await test.info().attach(name, {
    body: content,
    contentType: 'text/plain'
  });
}
