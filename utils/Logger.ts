import pino, { Logger as PinoLogger } from 'pino';
import { getEnvironmentConfig } from '../config/env.setup';

/**
 * Log Level Enumeration
 */
export enum LogLevel {
  DEBUG = 'debug',
  INFO = 'info',
  WARN = 'warn',
  ERROR = 'error',
}

/**
 * Centralized Logger Utility
 * Provides consistent logging across the framework
 */
export class Logger {
  private readonly logger: PinoLogger;
  private readonly moduleName: string;

  constructor(moduleName: string) {
    this.moduleName = moduleName;
    const envConfig = getEnvironmentConfig();

    this.logger = pino({
      level: envConfig.logLevel || LogLevel.INFO,
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
    });
  }

  /**
   * Log info level message
   * @param message - Log message
   * @param data - Optional associated data
   */
  public info(message: string, data?: Record<string, any>): void {
    this.logger.info({ ...data, module: this.moduleName }, message);
  }

  /**
   * Log debug level message
   * @param message - Log message
   * @param data - Optional associated data
   */
  public debug(message: string, data?: Record<string, any>): void {
    this.logger.debug({ ...data, module: this.moduleName }, message);
  }

  /**
   * Log warning level message
   * @param message - Log message
   * @param data - Optional associated data
   */
  public warn(message: string, data?: Record<string, any>): void {
    this.logger.warn({ ...data, module: this.moduleName }, message);
  }

  /**
   * Log error level message
   * @param message - Log message
   * @param error - Error object or additional data
   */
  public error(message: string, error?: Error | Record<string, any>): void {
    if (error instanceof Error) {
      this.logger.error(
        {
          module: this.moduleName,
          stack: error.stack,
          message: error.message,
        },
        message
      );
    } else {
      this.logger.error({ ...error, module: this.moduleName }, message);
    }
  }
}
