export default [{
  files:['**/*.js','**/*.mjs'],
  ignores:['node_modules/**','dist/**','docs/**','projects/**'],
  languageOptions:{ecmaVersion:'latest',sourceType:'module'},
  rules:{'constructor-super':'error','no-constant-condition':'error','no-dupe-args':'error','no-dupe-keys':'error','no-unreachable':'error','valid-typeof':'error','no-unsafe-finally':'error'},
}];
