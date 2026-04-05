import ExcelJS from 'exceljs';
import { Logger } from './Logger';

const logger = new Logger('ExcelReader');

/**
 * Read Excel file and return sheet data
 * @param filePath - Path to Excel file
 * @param sheetName - Name of sheet to read (default: first sheet)
 * @returns Array of rows
 * @throws Error if file reading or parsing fails
 */
export const readExcelFile = async (
  filePath: string,
  sheetName?: string | number
): Promise<any[][]> => {
  try {
    logger.info(`Reading Excel file: ${filePath}`);
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = sheetName
      ? workbook.getWorksheet(sheetName)
      : workbook.worksheets[0];

    if (!worksheet) {
      throw new Error(`Worksheet not found: ${sheetName}`);
    }

    const rows: any[][] = [];
    worksheet.eachRow((row: any) => {
      rows.push(row.values as any[]);
    });

    logger.info(`Successfully read Excel file with ${rows.length} rows`);
    return rows;
  } catch (error) {
    logger.error(`Failed to read Excel file: ${filePath}`, error as Error);
    throw new Error(
      `Failed to read Excel file: ${error instanceof Error ? error.message : String(error)}`
    );
  }
};

/**
 * Read Excel file and return data as array of objects
 * @param filePath - Path to Excel file
 * @param sheetName - Name of sheet to read (default: first sheet)
 * @returns Array of objects with headers as keys
 * @throws Error if file reading or parsing fails
 */
export const readExcelAsObjects = async (
  filePath: string,
  sheetName?: string | number
): Promise<Record<string, any>[]> => {
  try {
    logger.info(`Reading Excel file as objects: ${filePath}`);
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = sheetName
      ? workbook.getWorksheet(sheetName)
      : workbook.worksheets[0];

    if (!worksheet) {
      throw new Error(`Worksheet not found: ${sheetName}`);
    }

    const objects: Record<string, any>[] = [];
    const headers: string[] = [];

    worksheet.eachRow((row: any, rowNumber: number) => {
      if (rowNumber === 1) {
        // First row is headers
        headers.push(...(row.values as string[]).filter(Boolean));
      } else {
        const obj: Record<string, any> = {};
        const values = row.values as any[];
        headers.forEach((header, index) => {
          obj[header] = values[index + 1];
        });
        objects.push(obj);
      }
    });

    logger.info(`Successfully converted Excel to ${objects.length} objects`);
    return objects;
  } catch (error) {
    logger.error(`Failed to read Excel as objects: ${filePath}`, error as Error);
    throw error;
  }
};

/**
 * Get list of sheet names from Excel file
 * @param filePath - Path to Excel file
 * @returns Array of sheet names
 */
export const getExcelSheetNames = async (filePath: string): Promise<string[]> => {
  try {
    logger.info(`Getting sheet names from: ${filePath}`);
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const sheetNames = workbook.worksheets.map((ws: any) => ws.name);
    logger.debug(`Found ${sheetNames.length} sheets: ${sheetNames.join(', ')}`);
    return sheetNames;
  } catch (error) {
    logger.error(`Failed to get Excel sheet names: ${filePath}`, error as Error);
    throw error;
  }
};
