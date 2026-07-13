module.exports = {
  root: true,
  env: { browser: true, es2021: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
  ],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  settings: { react: { version: 'detect' } },
  plugins: ['react-refresh'],
  rules: {
    'react/react-in-jsx-scope': 'off',
    'react/prop-types': 'off',
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
  overrides: [
    {
      // Context files intentionally co-locate a Provider component with
      // its matching useX() hook (the standard React context pattern).
      // react-refresh's "only export components" rule flags this by
      // design, but it's not a bug here — fast refresh still works fine
      // for the exported component, it just also has to remount the hook
      // consumers, which is expected and harmless in this codebase.
      files: ['src/contexts/*.jsx'],
      rules: {
        'react-refresh/only-export-components': 'off',
      },
    },
  ],
};
