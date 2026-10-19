// Read-only inventory; run from saaspic-frontend. No selector is automatically purged.
const fs = require('node:fs');
const path = require('node:path');
const postcss = require('postcss');
function filesIn(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? filesIn(file) : [file];
  });
}
const files = filesIn('src');
const css = files.filter(file => file.endsWith('.css'));
const js = files.filter(file => /\.(?:js|jsx|mjs)$/.test(file));
const duplicates = [];
for (const file of css) {
  postcss.parse(fs.readFileSync(file, 'utf8')).walkRules(rule => {
    const seen = new Set();
    rule.each(decl => {
      if (decl.type !== 'decl') return;
      const key = `${decl.prop}:${decl.value}:${decl.important}`;
      if (seen.has(key)) duplicates.push({ file, line: decl.source.start.line, selector: rule.selector, declaration: key });
      seen.add(key);
    });
  });
}
const bytes = entries => entries.reduce((sum, file) => sum + fs.statSync(file).size, 0);
console.log(JSON.stringify({ cssFiles: css.length, cssSourceBytes: bytes(css), jsFiles: js.length, jsSourceBytes: bytes(js), duplicates }, null, 2));
