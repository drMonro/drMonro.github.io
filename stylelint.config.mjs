export default {
  plugins: ['stylelint-order', '@stylistic/stylelint-plugin'],
  rules: {
    'unit-disallowed-list': ['em', 'rem'],
    'order/properties-alphabetical-order': true,
    '@stylistic/block-opening-brace-newline-after': 'always',
    '@stylistic/block-closing-brace-newline-before': 'always',
    '@stylistic/block-closing-brace-newline-after': 'always',
    '@stylistic/declaration-block-semicolon-newline-after': 'always',
    '@stylistic/indentation': 2,
  },
};
