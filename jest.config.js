module.exports = {
  preset: 'react-native',
  transformIgnorePatterns: [
    'node_modules/(?!(react-native|@react-native|@react-navigation)/)',
  ],
  moduleNameMapper: {
    './src/navigation/AuthNavigator':
      '<rootDir>/__mocks__/MockNavigator.js',
    './src/navigation/AppNavigator':
      '<rootDir>/__mocks__/MockNavigator.js',
  },
};
