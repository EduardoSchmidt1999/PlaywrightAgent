import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expandEnv } from '../utils/helpers.js';

type EnvironmentEntry = {
  baseUrl: string;
  credentials: { email: string; password: string };
  timeout: number;
};

type EnvironmentConfig = Record<string, EnvironmentEntry>;

type ProjectConfig = {
  environment: string;
};

function loadEnv(): EnvironmentEntry {
  const root = process.cwd();
  const project = JSON.parse(
    readFileSync(resolve(root, 'config/project.config.json'), 'utf-8'),
  ) as ProjectConfig;
  const env = JSON.parse(
    readFileSync(resolve(root, 'config/environment.json'), 'utf-8'),
  ) as EnvironmentConfig;
  const entry = env[project.environment];
  if (!entry) {
    throw new Error(`Ambiente "${project.environment}" não encontrado em environment.json.`);
  }
  return entry;
}

const env = loadEnv();

export const credentials = {
  admin: {
    email: expandEnv(env.credentials.email),
    password: expandEnv(env.credentials.password),
  },
} as const;

export const expectedTabs = ['Kit de marca', 'Telas', 'Play'] as const;
