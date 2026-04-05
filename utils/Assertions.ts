import { Locator } from '@playwright/test';
import { Logger } from './Logger';

const logger = new Logger('CustomAssertions');

/**
 * Assert that an element is visible
 * @param locator - Playwright locator
 * @param customMessage - Optional custom message
 * @throws AssertionError if element is not visible
 */
export const assertElementVisible = async (
  locator: Locator,
  customMessage?: string
): Promise<void> => {
  try {
    const isVisible = await locator.isVisible();
    if (!isVisible) {
      const message = customMessage || 'Element is not visible';
      logger.error(message);
      throw new Error(message);
    }
    logger.debug('Element is visible');
  } catch (error) {
    logger.error('Assertion failed: Element visibility check', error as Error);
    throw error;
  }
};

/**
 * Assert that an element has specific text
 * @param locator - Playwright locator
 * @param expectedText - Expected text content
 * @throws AssertionError if text doesn't match
 */
export const assertTextContent = async (
  locator: Locator,
  expectedText: string
): Promise<void> => {
  try {
    const actualText = await locator.textContent();
    if (actualText?.trim() !== expectedText.trim()) {
      const message = `Expected text "${expectedText}" but got "${actualText}"`;
      logger.error(message);
      throw new Error(message);
    }
    logger.debug(`Text assertion passed: "${expectedText}"`);
  } catch (error) {
    logger.error('Assertion failed: Text content check', error as Error);
    throw error;
  }
};

/**
 * Assert that an element has specific attribute
 * @param locator - Playwright locator
 * @param attributeName - Attribute name
 * @param expectedValue - Expected attribute value
 * @throws AssertionError if attribute doesn't match
 */
export const assertAttributeValue = async (
  locator: Locator,
  attributeName: string,
  expectedValue: string
): Promise<void> => {
  try {
    const actualValue = await locator.getAttribute(attributeName);
    if (actualValue !== expectedValue) {
      const message = `Expected attribute "${attributeName}" to be "${expectedValue}" but got "${actualValue}"`;
      logger.error(message);
      throw new Error(message);
    }
    logger.debug(`Attribute assertion passed: ${attributeName}="${expectedValue}"`);
  } catch (error) {
    logger.error('Assertion failed: Attribute check', error as Error);
    throw error;
  }
};

/**
 * Assert that element count matches expected
 * @param locator - Playwright locator
 * @param expectedCount - Expected number of elements
 * @throws AssertionError if count doesn't match
 */
export const assertElementCount = async (
  locator: Locator,
  expectedCount: number
): Promise<void> => {
  try {
    const actualCount = await locator.count();
    if (actualCount !== expectedCount) {
      const message = `Expected ${expectedCount} elements but found ${actualCount}`;
      logger.error(message);
      throw new Error(message);
    }
    logger.debug(`Element count assertion passed: ${expectedCount}`);
  } catch (error) {
    logger.error('Assertion failed: Element count check', error as Error);
    throw error;
  }
};

/**
 * Assert that element is enabled
 * @param locator - Playwright locator
 * @throws AssertionError if element is disabled
 */
export const assertElementEnabled = async (locator: Locator): Promise<void> => {
  try {
    const isEnabled = await locator.isEnabled();
    if (!isEnabled) {
      const message = 'Element is not enabled';
      logger.error(message);
      throw new Error(message);
    }
    logger.debug('Element is enabled');
  } catch (error) {
    logger.error('Assertion failed: Element enabled check', error as Error);
    throw error;
  }
};

/**
 * Assert that element is disabled
 * @param locator - Playwright locator
 * @throws AssertionError if element is enabled
 */
export const assertElementDisabled = async (locator: Locator): Promise<void> => {
  try {
    const isDisabled = !(await locator.isEnabled());
    if (!isDisabled) {
      const message = 'Element is not disabled';
      logger.error(message);
      throw new Error(message);
    }
    logger.debug('Element is disabled');
  } catch (error) {
    logger.error('Assertion failed: Element disabled check', error as Error);
    throw error;
  }
};
