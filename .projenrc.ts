import { GemeenteNijmegenCdkApp } from '@gemeentenijmegen/projen-project-type';
import { javascript } from 'projen';

const project = new GemeenteNijmegenCdkApp({
  cdkVersion: '2.45.0',
  defaultReleaseBranch: 'main',
  name: 'tribe-brp-linker',
  projenrcTs: true,
  repository: 'https://github.com/GemeenteNijmegen/tribe-brp-linker.git',
  deps: [
    '@aws-sdk/client-dynamodb',
    '@aws-sdk/client-secrets-manager',
    '@aws-sdk/client-ssm',
    '@gemeentenijmegen/apiclient',
    '@gemeentenijmegen/apigateway-http',
    '@gemeentenijmegen/aws-constructs',
    '@gemeentenijmegen/cross-region-parameters',
    '@gemeentenijmegen/session',
    '@gemeentenijmegen/utils',
    '@types/aws-lambda',
    'axios',
    'cookie',
    'dotenv',
    'mustache',
    'openid-client',
  ],
  devDeps: [
    '@aws-sdk/types',
    '@gemeentenijmegen/projen-project-type',
    '@glen/jest-raw-loader',
    '@types/cookie',
    '@types/mustache',
    'aws-sdk-client-mock',
    'axios-mock-adapter',
  ],
  jestOptions: {
    jestConfig: {
      setupFiles: ['dotenv/config'],
      testPathIgnorePatterns: ['/node_modules/', '/cdk.out', '/test/playwright'],
      roots: ['src', 'test'],
      transform: {
        '\\.[jt]sx?$': new javascript.Transform('ts-jest'),
        '^.+\\.mustache$': new javascript.Transform('@glen/jest-raw-loader'),
      },
      moduleFileExtensions: [
        'js', 'json', 'jsx', 'ts', 'tsx', 'node', 'mustache',
      ],
    },
  },
  bundlerOptions: {
    loaders: {
      mustache: 'text',
    },
  },
  eslintOptions: {
    dirs: ['src'],
    devdirs: ['src/**/tests', '/test', '/build-tools'],
  },
  gitignore: [
    'src/app/**/tests/output',
    'local',
  ],
});
project.synth();