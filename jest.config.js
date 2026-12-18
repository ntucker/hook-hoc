module.exports = {
  roots: ['<rootDir>/src'],
  transform: {
    // ts-jest needs the JS compiler API, which TypeScript 7 no longer ships
    '^.+\\.tsx?$': ['ts-jest', { compiler: '@typescript/typescript6' }],
    '^.+\\.jsx?$': 'babel-jest',
  },
  testRegex: '(/__tests__/.*|(\\.|/)(test|spec))\\.tsx?$',
  coveragePathIgnorePatterns: ['test'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json'],
  testEnvironment: 'jsdom',
};
