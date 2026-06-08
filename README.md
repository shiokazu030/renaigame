# 恋愛依存脱出ゲーム診断

Cloudflare Pagesでそのまま公開できる静的サイトです。

## 構成

- `index.html`
- `styles.css`
- `script.js`

## リンク差し替え

`script.js` の先頭にある `CONFIG` を変更してください。

```js
const CONFIG = {
  lineUrl: "https://lin.ee/REPLACE_ME",
  noteUrl: "https://note.com/REPLACE_ME",
  shareUrl: location.href,
};
```

## Cloudflare Pages

1. このフォルダをGitHubリポジトリに置く
2. Cloudflare Pagesでリポジトリを接続
3. Build commandは空欄
4. Build output directoryは `/` またはこのフォルダをルートにした場合は空欄

ビルド不要のHTML/CSS/JavaScriptのみで動きます。
