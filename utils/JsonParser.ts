import { readFileSync } from 'fs';
import { Logger } from './Logger';

const logger = new Logger('JsonParser');

/**
 * Parse JSON file and return typed data
 * @param filePath - Path to JSON file
 * @returns Parsed JSON data
 * @throws Error if file reading or parsing fails
 */
export const parseJsonFile = (filePath: string): Record<string, any> => {
  try {
    logger.info(`Reading JSON file: ${filePath}`);
    const fileContent = readFileSync(filePath, 'utf-8');
    const parsedData = JSON.parse(fileContent);
    logger.info(`Successfully parsed JSON file: ${filePath}`);
    return parsedData;
  } catch (error) {
    logger.error(`Failed to parse JSON file: ${filePath}`, error as Error);
    throw new Error(
      `Failed to parse JSON file at ${filePath}: ${error instanceof Error ? error.message : String(error)}`
    );
  }
};

/**
 * Read specific key from JSON file
 * @param filePath - Path to JSON file
 * @param key - Key to retrieve from JSON
 * @returns Data for the specified key
 * @throws Error if key not found or file reading fails
 */
export const readJsonData = (filePath: string, key: string): any => {
  try {
    const data = parseJsonFile(filePath);
    if (!(key in data)) {
      throw new Error(`Key "${key}" not found in JSON file`);
    }
    logger.debug(`Retrieved key "${key}" from JSON file`);
    return data[key];
  } catch (error) {
    logger.error(`Failed to read JSON data for key "${key}"`, error as Error);
    throw error;
  }
};

/**
 * Read JSON file and get array of objects
 * @param filePath - Path to JSON file
 * @returns Array of objects
 * @throws Error if data is not an array
 */
export const readJsonArray = (filePath: string): any[] => {
  try {
    const data = parseJsonFile(filePath);
    if (!Array.isArray(data)) {
      throw new Error('JSON file does not contain an array');
    }
    logger.info(`Successfully read array with ${data.length} items from JSON`);
    return data;
  } catch (error) {
    logger.error(`Failed to read JSON array`, error as Error);
    throw error;
  }
};
