import { config as loadEnv } from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { existsSync } from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Supported test environments. Selected via the TEST_ENV environment variable.
 */
export type TestEnvironment = 'qa' | 'uat' | 'prod';

/**
 * Strongly-typed shape of the framework configuration loaded from <env>.env files.
 */
export interface FrameworkConfig {
  environment: TestEnvironment;
  baseUrl: string;
  browser: 'chromium' | 'firefox' | 'webkit';
  headless: boolean;
  timeout: number;
  retryCount: number;
}

/**
 * Resolves the active environment, loads the matching <env>.env file from the
 * config folder, and returns a normalized, strongly-typed configuration object.
 *
 * Precedence: real process.env values > values from the <env>.env file > defaults.
 */
export function loadFrameworkConfig(): FrameworkConfig {
  const environment = (process.env.TEST_ENV ?? 'qa').toLowerCase() as TestEnvironment;

  const envFilePath = resolve(__dirname, `${environment}.env`);
  if (existsSync(envFilePath)) {
    // Do not override variables already present in process.env (CI/CLI wins).
    loadEnv({ path: envFilePath });
  } else {
    console.warn(`[framework.config] Env file not found for "${environment}" at ${envFilePath}.`);
  }

  const config: FrameworkConfig = {
    environment,
    baseUrl: process.env.BASE_URL ?? 'http://localhost:5176/',
    browser: (process.env.BROWSER ?? 'chromium') as FrameworkConfig['browser'],
    headless: (process.env.HEADLESS ?? 'false').toLowerCase() === 'true',
    timeout: Number(process.env.TIMEOUT ?? 60000),
    retryCount: Number(process.env.RETRY_COUNT ?? 2),
  };

  return config;
}

export const frameworkConfig = loadFrameworkConfig();
