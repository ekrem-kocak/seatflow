export default {
  '*.{ts,html}': ['eslint --fix', 'prettier --write'],
  '*.{css,json,md,mjs,js,yml,yaml}': 'prettier --write --ignore-unknown',
};
