export default {
  '*.{ts,js,md,mdx}': 'eslint --max-warnings 0 --cache --fix --no-warn-ignored',
  '*': 'prettier --write --ignore-unknown',
};
