# hanakochinen.com — 知念華子 公式サイト

HTML・CSS・JavaScriptだけで作った静的サイトです。Cloudflare Pages で公開します。

## フォルダの中身

| ファイル | 内容 |
| --- | --- |
| `index.html` | TOP |
| `about.html` | About（思想とプロフィール） |
| `salon.html` | BE THE EDGE Salon |
| `academy.html` | BE THE EDGE Academy |
| `satsang.html` | Satsang（講座のお知らせ） |
| `journal/index.html` | Journal 一覧（Essay / News で絞り込み。`?cat=essay` で Essay だけを表示） |
| `journal/_template.html` | Journal 記事のひな形（公開しない） |
| `404.html` | ページが見つからないとき |
| `css/style.css` | 全ページ共通のデザイン |
| `js/main.js` | メニュー開閉、講座の詳細、Journal の絞り込み |
| `images/` | 写真（Journal の写真は `images/journal/` へ） |

## よくある更新（Claude Code に頼むときの言い方）

- **Journal に記事を足す**：「`journal/_template.html` をもとに、この記事を追加して。一覧にも載せて」と、本文・写真・日付・カテゴリー（Essay / News）を渡す。Essay は正方形サムネ（`images/journal/<slug>-sq.jpg`、黒地に英単語ひとつ）も用意して、TOP の Essays 欄にも載せる
- **Satsang のお知らせを足す**：「`satsang.html` の News に、この講座を追加して。TOP の News にも載せて」と、日時・形式・持ち物を渡す
- **文章を直す**：「`about.html` の〇〇を△△に変えて」

更新したら GitHub に保存すると、Cloudflare Pages が数分でサイトに反映します。

## リンク先

- 公式LINE：https://lin.ee/X7uk0UQ
- Instagram：https://www.instagram.com/hanaco.edge/
- オンラインサロン（YOOR）：https://yoor.jp/room/hanaco369

## デザインのルール

- 色：黒 `#0b0b0c`／白／グレー＋差し色の濃紺 `#1f2e4d`（ボタンとリンクだけ）
- 書体：和文 Shippori Mincho、欧文 Cormorant Garamond（Google Fonts）
- 料金はサロン（月額3,300円）以外は載せない。お申込みはすべて公式LINE、サロンだけ YOOR へ
