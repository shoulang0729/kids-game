import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { RANKINGS } from '../shared/leaderboard-policy.mjs';
import { arcadeCatalog } from './arcade-catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const games = JSON.parse(readFileSync(path.join(root, 'data/games.json'), 'utf8'));
const check = process.argv.includes('--check');
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const cell = value => String(value).replace(/\|/g, '&#124;').replace(/\r?\n/g, ' ');

function update(file, name, content) {
  const filename = path.join(root, file);
  const before = readFileSync(filename, 'utf8');
  const start = `<!-- BEGIN GENERATED: ${name} -->`;
  const end = `<!-- END GENERATED: ${name} -->`;
  if (before.split(start).length !== 2 || before.split(end).length !== 2) {
    throw new Error(`${file}: generated block ${name} must occur exactly once`);
  }
  const first = before.indexOf(start) + start.length;
  const last = before.indexOf(end);
  if (first > last) throw new Error(`${file}: invalid generated block ${name}`);
  const after = before.slice(0, first) + '\n' + content + '\n' + before.slice(last);
  if (before === after) return;
  if (check) throw new Error(`${file}: out of date; run npm run generate`);
  writeFileSync(filename, after);
}

update('index.html', 'cards', games.map(g => `<article class="card${g.entry ? ' portal' : ''}" data-game="${escape(g.id)}">
  <a class="preview-link" href="games/${escape(g.id)}/${escape(g.entry || 'index.html')}" tabindex="-1" aria-hidden="true"><img class="game-preview" src="assets/previews/${escape(g.id)}.jpg" alt="" width="960" height="540" loading="lazy" decoding="async"></a>
  <div class="game-copy">
  <div class="emoji" aria-hidden="true">${escape(g.emoji)}</div>
  <h2>${escape(g.title)}</h2>
  <p>${escape(g.description + (g.author ? `（${g.author}作）` : ''))}</p>
  <div class="game-links">
    <a class="badge play-link" href="games/${escape(g.id)}/${escape(g.entry || 'index.html')}">${g.id === 'online-demo' ? '接続テスト ▶' : g.entry ? 'ゲームをえらぶ ▶' : 'あそぶ ▶'}</a>
    ${g.manual ? `<a class="game-manual" href="wiki/${escape(g.manual)}.html">📖 説明書</a>` : ''}
    ${RANKINGS[g.id] ? `<a class="game-ranking" href="ranking/index.html?game=${escape(g.id)}">🏆 ランキング</a>` : ''}
  </div>
  </div>
</article>`).join('\n').replace(/[ \t]+\n/g, '\n'));

update('README.md', 'catalog', `公開トップページと同じ${games.length}件を、追加が新しい順から古い順に掲載しています（接続テスト用デモを含む）。

| ゲーム | せつめい | 作った人 | フォルダ | 説明書 |
|--------|----------|----------|----------|--------|
${games.map(g => `| ${cell(g.emoji)} [${cell(g.title)}](https://shoulang0729.github.io/kids-game/games/${g.id}/${g.entry || 'index.html'}) | ${cell(g.description)} | ${cell(g.author || '—')} | \`games/${g.id}/\` | ${g.manual ? `[説明書](https://shoulang0729.github.io/kids-game/wiki/${g.manual}.html)` : '—'} |`).join('\n')}`);

update('README.md', 'tree', '```\nkids-game/\n├── index.html ← 入り口ページ（生成）\n├── games/\n' +
  games.map((g, i) => `│   ${i === games.length - 1 ? '└' : '├'}── ${g.id}/${g.entry || 'index.html'} ← ${g.title}${g.entry ? '（店内はindex.html）' : ''}`).join('\n') +
  '\n├── data/games.json ← ゲーム情報の正本\n├── wiki/ ← ゲーム別のせつめいしょ・共通の案内\n├── ranking/ ← ランキング・記録の引継ぎ\n├── shared/ ← 共通の記録保存・ランキング方針\n├── assets/ ← アイコン画像\n├── online-server/ ← オンライン対戦・ランキングサーバー\n├── scripts/ ← 生成・整合性検査\n├── tests/ ← ブラウザ・ゲームの回帰テスト\n├── docs/refactoring.md ← 段階的な整理の計画\n├── .github/workflows/ ← PR検査・オンラインサーバーの公開\n├── package.json ← 開発用コマンド\n├── CONTRIBUTING.md ← 修正・追加・PRのルール\n└── README.md\n```');
update('wiki/index.html', 'navigation', games.filter(g => g.manual).map(g => `<a id="${escape(g.manual)}" data-manual href="${escape(g.manual)}.html#${escape(g.manual)}">${escape(g.emoji)} ${escape(g.title)}</a>`).join('\n'));
update('README.md', 'rankings', '| ゲーム | 記録 |\n|---|---|\n' + games.filter(g => RANKINGS[g.id]).map(g => `| [${cell(g.title)}](https://shoulang0729.github.io/kids-game/ranking/index.html?game=${g.id}) | ${Object.values(RANKINGS[g.id]).map(m => cell(m.label)).join('・')} |`).join('\n'));
for (const g of games.filter(g => g.manual)) {
  update(`wiki/${g.manual}.html`, 'manual-title', `<title>${escape(g.title)}のせつめいしょ - とみよこゲームランド</title>`);
  update(`wiki/${g.manual}.html`, 'manual-header', `<header><h1>${escape(g.emoji)} ${escape(g.title)}のせつめいしょ</h1>
<p class="sub">${escape(g.author)}作</p></header>
<nav aria-label="ゲームの案内">
<a href="../index.html">🏠 トップ</a>
<a class="play-link" href="../games/${escape(g.id)}/${escape(g.entry || 'index.html')}">${g.id === 'online-demo' ? '🧪 接続テスト' : '▶ あそぶ'}</a>
${RANKINGS[g.id] ? `<a href="../ranking/index.html?game=${escape(g.id)}">🏆 ランキング</a>` : ''}
<a href="../ranking/index.html">👤 名前・記録の引継ぎ</a>
</nav>`);
}
const groups = arcadeCatalog(root);
for (const g of games.filter(g => g.manual || RANKINGS[g.id])) {
  const links = `<nav class="game-page-links" aria-label="ゲームの案内">
  ${g.manual ? `<a class="game-manual" href="../../wiki/${escape(g.manual)}.html">📖 説明書</a>` : ''}
  ${RANKINGS[g.id] ? `<a class="game-ranking" href="../../ranking/index.html?game=${escape(g.id)}">🏆 ランキング</a>` : ''}
</nav>${RANKINGS[g.id] ? '\n<script type="module" src="../../shared/play-count-client.mjs"></script>' : ''}`.replace(/[ \t]+\n/g, '\n');
  const file = `games/${g.id}/index.html`;
  update(file, 'game-links', links);
  for (const name of ['battle-links', 'result-links', 'pause-links'])
    if (readFileSync(path.join(root, file), 'utf8').includes(`<!-- BEGIN GENERATED: ${name} -->`)) update(file, name, links);
}
update('games/kochan-3d-arcade/lobby.html', 'arcade-lobby', groups.map(group => `<section id="${group.id}">
  <h2>${escape(group.name)} <small>${group.entries.length}種類</small></h2>
  <div class="cards">
${group.entries.map(e => `<a class="game-card" href="index.html?game=${e.id}">
    <span class="icon" aria-hidden="true">${escape(e.icon)}</span>
    <h3>${escape(e.name)}</h3><p>${escape(e.hint)}</p><span class="play">この台へ ▶</span>
  </a>`).join('\n')}
  </div>
</section>`).join('\n'));
console.log(check ? 'PASS: generated catalog is up to date' : 'Generated homepage, README, individual manual navigation and 3D lobby');

