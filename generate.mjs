import { readFileSync, writeFileSync } from 'node:fs';
import { strict as assert } from 'node:assert';

const file = path => new URL(path, import.meta.url);
const records = JSON.parse(readFileSync(file('sites.json'), 'utf8'));
const owner = 'RunningShrimp';
const host = 'https://runningshrimp.github.io/';
const seen = new Set();
assert(records.length, '目录不能为空');
const sites = records.map(row => {
  const { name, category, title, desc, topics } = row;
  assert(/^[a-zA-Z0-9_-]+$/.test(name) && name !== 'my-navigation', '仓库名无效');
  assert(!seen.has(name.toLowerCase()), '重复仓库 ' + name);
  seen.add(name.toLowerCase());
  assert([title, category, desc].every(v => typeof v === 'string' && v.trim()), name);
  assert(Array.isArray(topics) && topics.every(t => typeof t === 'string'), name);
  return { ...row, pagesUrl: host + name + '/', repoUrl: 'https://github.com/' + owner + '/' + name };
});
const categories = [...new Set(sites.map(s => s.category))];
const meta = { owner, total: sites.length, categoryCount: categories.length };
const data = [
  '// 由 sites.json 生成。修改目录后运行 node generate.mjs。',
  'const SITES = ' + JSON.stringify(sites, null, 2) + ';',
  'const CATEGORIES = ' + JSON.stringify(categories) + ';',
  'const META = ' + JSON.stringify(meta) + ';'
].join('\n') + '\n';
const lines = ['# RunningShrimp 学习站导航', '', '> 共 ' + sites.length + ' 个交互式学习站。'];
for (const cat of categories) {
  lines.push('', '## ' + cat, '');
  for (const s of sites.filter(s => s.category === cat)) {
    lines.push('- [' + s.title + '](' + s.pagesUrl + ') ' + s.desc);
  }
}
lines.push('', '[打开学习导航](' + host + 'my-navigation/)', '');
for (const [name, content] of [['data.js', data], ['llms.txt', lines.join('\n')]]) {
  if (process.argv.includes('--check')) assert.equal(readFileSync(file(name), 'utf8'), content, name + ' 需要重新生成');
  else writeFileSync(file(name), content);
}
console.log(meta);
