# 🎮 とみよこゲームランド

ようちゃん・こうちゃん・としくんが作ったゲームを集めて公開するサイトです。
ブラウザだけで遊べます（インストール不要）。

## 🌐 公開ページ

GitHub Pages で公開しています：

**https://shoulang0729.github.io/kids-game/**

各ゲームの遊び方はトップの「あそぶ」の隣の「説明書」から開けます。[共通の案内と説明書の入口](https://shoulang0729.github.io/kids-game/wiki/) も利用できます。

## 🏆 いちばん遊ばれたゲーム

トップページに、全員のプレイ回数をサーバーで集計した1位と回数を表示します。同数なら同率1位です。名前を押すとそのゲームへ進めます。「回数を更新」で最新の集計を取得できます。

実際の開始を数え、ページの表示だけでは増えません。同じ人の再プレイも含み、オンライン対戦は参加した人ごとに1回（CPU・観戦は対象外）、3Dゲームセンターは各台の開始ごとに1回です。個人名やランキングの引継ぎコードは送りません。集計開始前のプレイ回数は復元しません。

通信失敗時は同じ開始イベントをブラウザに保存し、次のページを開いたときや接続復帰時に再送します（7日以内・最大200件、保存が使えない場合はそのページ内のみ）。サーバーが同じイベントを重複カウントしないため、再送で回数は増えません。これはプレイ開始の集計で、人数や不正を防止した競技記録ではありません。

サーバーの v4 マイグレーションで SQLite の PlayCounts を追加します。既存の対戦・最高記録の保存先は変わりません。mainへのマージ後は既存の自動デプロイでサーバーも更新されます。サーバーの更新前や通信失敗時はトップに読み込みエラーを表示し、ゲームはそのまま遊べます。

## 👤 名前・記録の設定とゲーム別ランキング

[名前・記録の設定](https://shoulang0729.github.io/kids-game/ranking/) で名前を登録すると、ゲーム別の最高記録をCloudflareへ保存します。引継ぎコードを自分の別端末に入力すると同じランキング記録を使えます。同じ名前でもコードが違えば別人として記録されます。ゲームの途中状態・所持品は引き継ぎません。

各ゲームのランキングは、公開トップの「あそぶ」「説明書」の横とゲーム画面から開けます。ランキングを初めて開くと「名前を入力してね」と表示され、名前を登録するまでランキングには進めません。登録済みなら次からすぐ開けます。名前変更と引継ぎコードは右上の小さい「名前を変更する」ボタンから行えます。「比べる記録」を大きく表示し、別のゲームのランキングにも切り替えられます。下の大きな「これを遊ぶ」で選んだゲームへ進めます。順位の差や上位20人以内といった補足表示はありません。

<!-- BEGIN GENERATED: rankings -->
| ゲーム | 記録 |
|---|---|
| [星剣無双3D](https://shoulang0729.github.io/kids-game/ranking/index.html?game=starblade-3d) | ストーリークリア数・クリアしたチャレンジ |
| [丸をタップ！](https://shoulang0729.github.io/kids-game/ranking/index.html?game=tap-circle) | 20秒の最高得点 |
| [こうちゃんの3Dゲームセンター](https://shoulang0729.github.io/kids-game/ranking/index.html?game=kochan-3d-arcade) | 景品獲得数・景品の種類 |
| [カオス世界大崩壊 ULTRA X INFINITE](https://shoulang0729.github.io/kids-game/ranking/index.html?game=chaos-ultra-x) | 最高撃破数・最高到達WAVE |
| [スネークバトルオンライン](https://shoulang0729.github.io/kids-game/ranking/index.html?game=snake-battle-online) | 通算優勝回数・オンライン最長記録 |
| [スネークバトル](https://shoulang0729.github.io/kids-game/ranking/index.html?game=snake-battle) | 1Pの最長記録・1Pの最多撃破 |
| [惑星ぶっこわし3D](https://shoulang0729.github.io/kids-game/ranking/index.html?game=planet-smash) | クリアした惑星 |
| [料理ゲーム](https://shoulang0729.github.io/kids-game/ranking/index.html?game=cooking) | 最高料理ポイント |
| [ようちゃんバトル](https://shoulang0729.github.io/kids-game/ranking/index.html?game=youchan-battle) | 無限モード突破数・防衛クリア数・ストーリー進行 |
| [へびゲーム](https://shoulang0729.github.io/kids-game/ranking/index.html?game=snake) | 最高得点 |
| [地獄基地防衛](https://shoulang0729.github.io/kids-game/ranking/index.html?game=base-defense) | 最高到達ウェーブ |
<!-- END GENERATED: rankings -->

オンラインの優勝回数・最長記録はサーバーの対戦結果から集計し、合言葉の部屋内の勝ち数も保存します。部屋内は従来どおり名前単位、全体ランキングは引継ぎコード単位です。プロフィールを登録する前のオンライン対戦は全体ランキングには入りません。ソロのランキングはゲーム画面から送信する自己記録で、厳密な競技用の不正対策を保証するものではありません。ローカル版スネークバトルは1Pの記録を登録します。得点のない接続テスト用デモは対象外です。

通信に失敗したソロの記録はブラウザに残し、名前・記録の設定画面で再送できます。以前のブラウザ内最高記録（へび・丸をタップ・カオス・景品数）もプロフィール登録時に送信します。これまでメモリから失われたオンラインの勝ち数は復元できません。

## 🌏 ほかの人が作ったゲーム

トップの「ほかの人が作ったゲーム」から、外部サイトを新しいタブで開けます。

- [取調室の小宮](https://claude.ai/artifact/HgsUQQywVPG8X87dp1NWHu)：堀井雄二さんがAIを使って制作した推理ゲーム。事件の取り調べがテーマです。
- [80億分の1](https://1in8b.life/)：世界の統計に基づく人生シミュレーター。日本語対応。公式対象年齢は15歳以上で、死や暴力などの話題があるため、子供が遊ぶ前に保護者と内容を確認してください。

外部作品は家族制作のゲーム一覧・プレイ回数集計・ゲームランドのランキングには含みません。遊び方や利用条件はリンク先を確認してください。

## トップページの見た目

淡い背景と余白を使い、実際のゲーム画面の画像から作品を選べる構成です。新しい2作品を大きく、その後の作品をコンパクトに並べます。説明書・ランキングは「あそぶ」の横にあります。端末の配色設定に合わせてダーク表示にも対応します。

トップの画像は `assets/previews/<ゲームID>.jpg` に置いた960×540のプレー中の画面です。表紙や設定画面ではなく、実際に開始してから撮影します。3Dゲームセンターはレースのプレー中、オンライン対戦はローカルサーバー上のCPU対戦、接続テスト用デモは接続後の画面を使っています。新作追加時や画面を変更したときは、そのゲームの画像も更新してください。画像のリンク・ゲーム一覧は `npm run generate` で生成します。

## 🕹️ ゲーム一覧

<!-- BEGIN GENERATED: catalog -->
公開トップページと同じ12件を、追加が新しい順から古い順に掲載しています（接続テスト用デモを含む）。

| ゲーム | せつめい | 作った人 | フォルダ | 説明書 |
|--------|----------|----------|----------|--------|
| ⚔️ [星剣無双3D](https://shoulang0729.github.io/kids-game/games/starblade-3d/index.html) | 3Dの戦場で大軍を突破！３章18話・12種類のチャレンジ。剣・魔法・必殺技で王国を取りもどそう | ようちゃん | `games/starblade-3d/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/starblade-3d.html) |
| 🎯 [丸をタップ！](https://shoulang0729.github.io/kids-game/games/tap-circle/index.html) | 出てくる丸をタップ！20秒で何点とれるかな？最高記録に挑戦しよう | ようちゃん | `games/tap-circle/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/tap-circle.html) |
| 🕹️ [こうちゃんの3Dゲームセンター](https://shoulang0729.github.io/kids-game/games/kochan-3d-arcade/lobby.html) | 専用入口で全37種類から選ぼう！クレーン・立体スポーツ・レースなど。店内を歩いて探すこともできる | こうちゃん | `games/kochan-3d-arcade/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/kochan-arcade.html) |
| 🌌 [カオス世界大崩壊 ULTRA X INFINITE](https://shoulang0729.github.io/kids-game/games/chaos-ultra-x/index.html) | 20形態に進化！ブラックホール・トリプルボス・無限ドローン・巨大戦艦で生き残れ！ | ようちゃん | `games/chaos-ultra-x/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/chaos-ultra-x.html) |
| 🌐 [スネークバトルオンライン](https://shoulang0729.github.io/kids-game/games/snake-battle-online/index.html) | 合言葉で友だちとオンライン対戦！CPUもまざって10匹でバトル。アイテムで逆転をねらえ | こうちゃん&としくん | `games/snake-battle-online/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/snake-online.html) |
| 🧪 [オンラインちびデモ](https://shoulang0729.github.io/kids-game/games/online-demo/index.html) | 接続テスト用の機能です。同じ合言葉で別の端末と四角を動かして通信を確認（4人まで） | としくん | `games/online-demo/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/online-demo.html) |
| 🐲 [スネークバトル](https://shoulang0729.github.io/kids-game/games/snake-battle/index.html) | 最大4人＆CPUと対戦するスネーク！顔やステージも自分で描ける本格バトル | こうちゃん | `games/snake-battle/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/snake-battle.html) |
| 🌌 [惑星ぶっこわし3D](https://shoulang0729.github.io/kids-game/games/planet-smash/index.html) | 惑星をタッチしてこわそう！お金をためて強い攻撃を解放。地球から宇宙皇帝まで18ステージ | ようちゃん | `games/planet-smash/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/planet.html) |
| 🍳 [料理ゲーム](https://shoulang0729.github.io/kids-game/games/cooking/index.html) | ミッションの料理を作ろう！食材を切ったり焼いたり。ショップ・図鑑・実績つき | こうちゃん | `games/cooking/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/cooking.html) |
| ⚔️ [ようちゃんバトル](https://shoulang0729.github.io/kids-game/games/youchan-battle/index.html) | ストーリー・無限・防衛モードのRPGバトル！武器を強くして魔王をたおせ | ようちゃん | `games/youchan-battle/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/battle.html) |
| 🐍 [へびゲーム](https://shoulang0729.github.io/kids-game/games/snake/index.html) | りんごを食べてへびをのばそう！かべと自分に気をつけて | としくん | `games/snake/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/snake.html) |
| ☠️ [地獄基地防衛](https://shoulang0729.github.io/kids-game/games/base-defense/index.html) | 基地をつくって、せめてくるてきからコアをまもれ！ | こうちゃん | `games/base-defense/` | [説明書](https://shoulang0729.github.io/kids-game/wiki/defense.html) |
<!-- END GENERATED: catalog -->

- 3Dゲームセンターの遊び方：左下のスティックで歩く、画面をスライドして見回す、⚡長押しでダッシュ。
  クレーンやビデオゲームは台のボタン、立体スポーツはコース・ボール・的に直接タッチして遊びます。
  景品・最高記録は使っているブラウザに保存されます。別のサイトや端末の保存とは共有されません。

## 📁 リポジトリ構成

<!-- BEGIN GENERATED: tree -->
```
kids-game/
├── index.html ← 入り口ページ（生成）
├── games/
│   ├── starblade-3d/index.html ← 星剣無双3D
│   ├── tap-circle/index.html ← 丸をタップ！
│   ├── kochan-3d-arcade/lobby.html ← こうちゃんの3Dゲームセンター（店内はindex.html）
│   ├── chaos-ultra-x/index.html ← カオス世界大崩壊 ULTRA X INFINITE
│   ├── snake-battle-online/index.html ← スネークバトルオンライン
│   ├── online-demo/index.html ← オンラインちびデモ
│   ├── snake-battle/index.html ← スネークバトル
│   ├── planet-smash/index.html ← 惑星ぶっこわし3D
│   ├── cooking/index.html ← 料理ゲーム
│   ├── youchan-battle/index.html ← ようちゃんバトル
│   ├── snake/index.html ← へびゲーム
│   └── base-defense/index.html ← 地獄基地防衛
├── data/games.json ← ゲーム情報の正本
├── wiki/ ← ゲーム別のせつめいしょ・共通の案内
├── ranking/ ← ランキング・記録の引継ぎ
├── shared/ ← 共通の記録保存・ランキング方針
├── assets/ ← アイコン画像
├── online-server/ ← オンライン対戦・ランキングサーバー
├── scripts/ ← 生成・整合性検査
├── tests/ ← ブラウザ・ゲームの回帰テスト
├── docs/refactoring.md ← 段階的な整理の計画
├── .github/workflows/ ← PR検査・オンラインサーバーの公開
├── package.json ← 開発用コマンド
├── CONTRIBUTING.md ← 修正・追加・PRのルール
└── README.md
```
<!-- END GENERATED: tree -->

- ルートの `index.html` がトップの「入り口ページ」です。
- ゲームは1つずつ `games/<ゲーム名>/` フォルダに入れます。画面のHTML・見た目のCSS・処理のJSを同じフォルダに置きます。
- タイトル・作者・説明・掲載順は `data/games.json` で管理します。配信時のビルドは不要です。
- オンライン対戦は別のサーバー（`online-server/`）も使います。静的ページの公開とサーバーの公開は別です。

## ➕ あたらしいゲームのふやしかた

作業は新しいブランチで行い、PRを作成します。詳しくは [CONTRIBUTING.md](CONTRIBUTING.md) を見てください。

1. `games/<ゲーム名>/` に `index.html`・`style.css`・`game.js` を用意する。
2. `data/games.json` にタイトル・絵文字・説明・作者・説明書のセクションIDを追加する。
3. `wiki/<manual>.html` にそのゲームだけの遊び方を追加する。接続テスト用デモなど説明書を省く場合は、`manual: null` と `manualNote` に理由を書く。
4. `npm run generate` でトップページ・README・説明書の目次を更新する。`GENERATED` で囲まれた範囲は直接編集しない。
5. `npm test` を実行し、PRを作成する。新しいゲームには `tests/browser/run.cjs` に操作シナリオも追加する。

PRを `main` にマージすると、公開処理のあとに入り口ページへ反映されます。

## 🚀 公開のしかた（GitHub Pages）

1. GitHub のこのリポジトリを開く
2. **Settings** → **Pages** を開く
3. **Build and deployment** の **Source** を **Deploy from a branch** にする
4. **Branch** を `main`（公開したいブランチ）、フォルダを `/ (root)` にして **Save**
5. 少し待つと `https://shoulang0729.github.io/kids-game/` で公開されます


## 🧪 3Dゲームセンターの確認

Node.js があれば、リポジトリのルートで次を実行できます（追加ライブラリ不要）。

```sh
node tests/kochan-3d-arcade/fields.cjs
node tests/kochan-3d-arcade/videogames.cjs
node tests/kochan-3d-arcade/regression.cjs
```

公開HTMLが実際に読み込むJavaScriptを使って、全37種類、景品のつかみ位置、無限生成・保存、スポーツの直接タッチ、キャンセル、再プレイをシミュレーションします。実際のWebGL描画やiPadでの操作感は別途実機で確認してください。

## 🧪 サイト全体の確認

初回は Node.js 22 以降で次を実行します。

```sh
npm ci
npx playwright install chromium
npm test
```

LinuxでブラウザのOS依存ライブラリがない場合は `npx playwright install --with-deps chromium` を使います。既存のChromiumを使う場合は `CHROMIUM_PATH=/path/to/chromium npm run test:browser` でも実行できます。

- `npm run generate`: 一覧・README・説明書の目次を生成
- `npm run check`: 生成漏れ、JavaScript構文、ゲーム登録漏れ、リンク・アンカー切れ、ID重複を検査
- `npm run test:rules`: 小さいゲームの時間・得点・衝突・再開始・保存互換を検査
- `npm run test:arcade`: 3Dゲームセンターの既存の詳細テスト
- `npm run test:browser`: 全ゲームの起動・代表操作をスマホ幅390pxとPC幅1280pxで確認

サーバー側は `npm ci --prefix online-server` の後に `npm test --prefix online-server` で、ローカルのCloudflare実行環境とSQLiteを使い、保存・再起動・部屋別集計・二重加算防止を検査します。本番サーバーのデータには触れません。

PRでは高速な整合性検査が通った後にブラウザ検査が実行されます。オンライン2作品はWebSocket応答をテスト側で再現し、実サーバーへ接続せず入退室を確認します。実端末の操作感、全ステージ、実際の複数端末間通信を網羅するものではありません。

段階的な整理の進め方は [リファクタリング計画](docs/refactoring.md) を見てください。

