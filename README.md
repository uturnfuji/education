# ときのふるさと（仮称）

日本の歴史を「その土地に生きた同年代の若者の物語」として体験できる、中高生向けの歴史学習アプリの構想です。

## ドキュメント

| 文書 | 内容 |
|---|---|
| [docs/business-concept.md](docs/business-concept.md) | 事業構想書（ターゲット、進め方、収益モデル、リスク、KPI） |
| [docs/app-concept.md](docs/app-concept.md) | アプリのコンセプトと機能設計（没入感・ストーリー性・ゲーミフィケーション） |
| [docs/design-guidelines.md](docs/design-guidelines.md) | デザインガイドライン（Apple HIG準拠、日本らしい余白とシンプルさ） |
| [docs/mvp-spec.md](docs/mvp-spec.md) | Web版MVPの仕様と物語のひな型 |
| [docs/user-interview-students.md](docs/user-interview-students.md) | 中高生ヒアリング・アンケート項目 |
| [docs/season-uji.md](docs/season-uji.md) | シーズン「宇治 —— 水と茶の1221年」の構成と、史実・伝承・創作の区別、監修で確かめる点 |
| [docs/season-nara.md](docs/season-nara.md) | シーズン「奈良 —— 木の1438年」の構成、選択肢の史実クイズのしくみ、監修で確かめる点 |
| [docs/season-konbu.md](docs/season-konbu.md) | シーズン「昆布ロード —— うま味の1000キロ」（蝦夷地・北前船・富山の売薬・うま味の発見） |
| [docs/season-arita.md](docs/season-arita.md) | シーズン「有田 —— 白い器が世界を渡った410年」（朝鮮の陶工・伊万里の輸出・マイセン・ウィーン万博） |
| [docs/season-yakushima.md](docs/season-yakushima.md) | シーズン「屋久島 —— 伐った森が、世界遺産になるまで」（平木の年貢・ウィルソン株・小杉谷・世界自然遺産） |

## 画面デザイン

MVPの画面デザイン（11画面、タップで画面遷移を試せます）：https://claude.ai/artifact/MHqG1nGZ3nuJ8tMEW24vKo

同じキャンバスの Page 2 に、リニューアル案「没入」パターン（全面の絵の上に、文字と操作パーツをすりガラスで重ねる。11画面）があります。

## アプリ（Web版MVP）

試せるリンク（非公開・スマホのブラウザ推奨）：https://claude.ai/artifact/4yQXvDaNyKWJ6YQ2qNEwNd

リニューアル版（没入デザイン・試作）は、同じアプリの `#/v2` にあります。プロフィールの設定にある「リニューアル版を試す」から開けます。進み具合・カード・クイズの記録は旧版と共通なので、行き来しても続きから遊べます。

`app/` にあります。Node.js 20 以上が必要です。

```bash
cd app
npm install
npm run dev      # 開発用サーバー（http://localhost:5173）
npm test         # ロジックと物語データのテスト
npm run build    # 公開用のファイルを app/dist に作る
```

`app/dist` は静的ファイルだけなので、どのWebサーバーにも置けます。

| 場所 | 内容 |
|---|---|
| `app/src/content/` | 物語（柚木宿の3章、宇治の9章、奈良の7章、昆布ロード・有田・屋久島の各5章）、決断のその後の未来と史実クイズのヒント（史実の道と、もしもの道。`futures.ts`・`futures-nara.ts`・`futures-konbu.ts`・`futures-arita.ts`・`futures-yakushima.ts`）、図鑑カード、クイズ、用語説明。地域を増やすときはここにデータを足す |
| `app/src/screens/` | 画面（はじまり、物語、年表、章を遊ぶ、地図、図鑑、学ぶ、プロフィール） |
| `app/src/components/ui.tsx` | タブバー・画像の枠・時代表示などの共通部品 |
| `app/src/state/` | 進み具合の保存（端末の中） |
| `app/src/lib/` | 計測イベント、判断タイプ診断、連続学習日数 |
| `app/src/styles/base.css` | デザイントークン（生成り・墨・朱、ダークモード） |
| `app/src/v2/` | リニューアル版（没入デザイン）。画面と `v2.css` は旧版と別で、物語データ・判定ロジック・進み具合は共通。絵は奈良の情景10枚（AI生成のイメージ、`v2/assets/`）。絵の無い場面（柚木宿・宇治）は、墨地に年号を大きく出す。割り当ては `v2/scenes.ts` で、物語データの `VisualSpec.src` に素材が入ればそちらを優先する |
