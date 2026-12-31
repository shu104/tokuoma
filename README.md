# tokuoma

スマブラSPの全キャラから5体ずつ抽選し、各プレイヤーが3体と順番（1〜3番手）を選んで、最後に同時開示する2人用アプリです。1台の端末を交代で操作します。

```sh
npm install
npm run dev   # http://localhost:3000
```

キャラ一覧と画像は [Ultimate Frame Data](https://ultimateframedata.com/smash) のものを `public/characters/` に保存しています。キャラクターの権利は任天堂および各権利者に帰属します。

キャラを増減する場合は `lib/characters.ts` のIDと `public/characters/<ID>.webp` を編集してください。

## 公開

`npm run build` で `out/` に静的ファイルを書き出し、Cloudflare Workersの静的アセットとして配信します（設定は `wrangler.jsonc`）。

- ビルドコマンド: `npm run build`
- デプロイコマンド: `npx wrangler deploy`

GitHub Pagesへ公開する場合は、ActionsからDeploy to GitHub Pagesを手動で実行します。サブパスで公開するときは環境変数 `NEXT_PUBLIC_BASE_PATH` にパスを指定します。
