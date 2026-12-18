const Module = require('module');

// TypeScript 7 no longer ships the JS compiler API that typescript-eslint
// loads via require('typescript'), so serve TypeScript 6's API in its place.
const typescriptPath = require.resolve('typescript');
const typescript6 = new Module(typescriptPath);
typescript6.exports = require('@typescript/typescript6');
typescript6.loaded = true;
require.cache[typescriptPath] = typescript6;

module.exports = {
  extends: ['plugin:@anansi/typescript'],
  rules: {
    '@typescript-eslint/no-empty-function': 'warn',
  },
  parserOptions: { project: './tsconfig.json' },
};
