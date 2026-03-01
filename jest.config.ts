import type { Config } from '@jest/types';
import { pathsToModuleNameMapper } from 'ts-jest';
import { readFileSync } from 'fs';

// Parse tsconfig.json manually since we can't use require in ES modules
const tsConfig = JSON.parse(readFileSync('./tsconfig.json', 'utf-8'));
const { compilerOptions } = tsConfig;

export default {
  moduleFileExtensions: ['js', 'json', 'ts'],
  setupFiles: ['./test/jest.setup.ts'],
  testRegex: '.*\\.spec\\.ts$',
  transform: {
    '^.+\\.(t|j)s$': 'ts-jest',
  },
  collectCoverageFrom: [
    '<rootDir>/src/**/*.(t|j)s',
    '!src/**/*.module.ts',
    '!src/**/entities/*',
    '!src/**/migrations/*',
  ],
  coverageDirectory: 'coverage',
  testEnvironment: 'node',
  moduleNameMapper: pathsToModuleNameMapper(compilerOptions.paths, {
    prefix: '<rootDir>',
  }),
  preset: 'ts-jest',
} as Config.InitialOptions;
