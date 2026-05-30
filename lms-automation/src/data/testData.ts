import { createRequire } from 'node:module';

/**
 * Typed loader for the JSON test data.
 *
 * Reading the JSON through createRequire keeps a single source of truth in
 * testData.json while avoiding ESM JSON import-attribute incompatibilities
 * between the TypeScript checker and the Node runtime.
 */
const require = createRequire(import.meta.url);

export interface UserCredentials {
  userId: string;
  password: string;
  role?: string;
}

export interface TestData {
  validUsers: Record<'student' | 'faculty' | 'admin', UserCredentials>;
  invalidUsers: Record<string, UserCredentials>;
  registration: Record<string, Record<string, string>>;
  contact: Record<string, Record<string, string>>;
  subscription: Record<string, Record<string, string>>;
  activity: { validId: string; invalidId: string };
  externalData: { searchByName: string; searchNoMatch: string };
}

const testData = require('./testData.json') as TestData;

export default testData;
