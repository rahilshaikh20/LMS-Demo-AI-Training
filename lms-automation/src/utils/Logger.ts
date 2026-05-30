/**
 * Lightweight, dependency-free logger with level-based, timestamped output.
 *
 * Each instance is tagged with a context (typically the page object or spec name)
 * so log lines are easy to trace back to their source during debugging and in CI logs.
 */
export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG' | 'STEP';

export class Logger {
  private readonly context: string;

  constructor(context: string) {
    this.context = context;
  }

  /** Factory helper for concise instantiation. */
  static create(context: string): Logger {
    return new Logger(context);
  }

  private write(level: LogLevel, message: string): void {
    const timestamp = new Date().toISOString();
    const line = `[${timestamp}] [${level}] [${this.context}] ${message}`;

    if (level === 'ERROR') {
      console.error(line);
    } else if (level === 'WARN') {
      console.warn(line);
    } else {
      console.log(line);
    }
  }

  info(message: string): void {
    this.write('INFO', message);
  }

  warn(message: string): void {
    this.write('WARN', message);
  }

  error(message: string): void {
    this.write('ERROR', message);
  }

  debug(message: string): void {
    if ((process.env.LOG_LEVEL ?? '').toUpperCase() === 'DEBUG') {
      this.write('DEBUG', message);
    }
  }

  /** Marks a high-level business step (mirrors Allure steps in the report). */
  step(message: string): void {
    this.write('STEP', message);
  }
}
