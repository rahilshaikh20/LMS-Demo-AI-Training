import { frameworkConfig, type FrameworkConfig, type TestEnvironment } from '../config/framework.config.js';

/**
 * Singleton accessor around the loaded {@link FrameworkConfig}.
 *
 * Centralizes all environment-driven values so page objects, fixtures, and tests
 * never read process.env directly (Single Responsibility + one source of truth).
 */
export class ConfigManager {
  private static instance: ConfigManager;
  private readonly config: FrameworkConfig;

  private constructor() {
    this.config = frameworkConfig;
  }

  static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  get environment(): TestEnvironment {
    return this.config.environment;
  }

  get baseUrl(): string {
    return this.config.baseUrl;
  }

  get browser(): FrameworkConfig['browser'] {
    return this.config.browser;
  }

  get headless(): boolean {
    return this.config.headless;
  }

  get timeout(): number {
    return this.config.timeout;
  }

  get retryCount(): number {
    return this.config.retryCount;
  }

  /** Builds a fully-qualified URL for a relative route (e.g. "/contact"). */
  buildUrl(path = ''): string {
    const base = this.baseUrl.endsWith('/') ? this.baseUrl.slice(0, -1) : this.baseUrl;
    const suffix = path.startsWith('/') ? path : `/${path}`;
    return path ? `${base}${suffix}` : `${base}/`;
  }

  /** Returns the entire immutable config object (for logging/diagnostics). */
  getAll(): Readonly<FrameworkConfig> {
    return this.config;
  }
}

export const configManager = ConfigManager.getInstance();
