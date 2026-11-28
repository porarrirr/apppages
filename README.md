# Mesh Toolkit

App Store 向けの製品情報、サポート、プライバシーポリシーを Astro と Tailwind CSS で管理します。

| 項目 | URL |
| --- | --- |
| マーケティング | https://porarrirr.github.io/apppages/ |
| サポート | https://porarrirr.github.io/apppages/support/ |
| プライバシーポリシー | https://porarrirr.github.io/apppages/privacy/ |

Node.js 24 で `npm ci` を実行します。`npm run dev` でローカル表示でき、`npm run build` は静的ファイルを `dist/` に出力します。

`main` への変更は GitHub Actions がビルドし、GitHub Pages に反映します。App Store の製品ページをリンクするには、リポジトリ変数 `PUBLIC_APP_STORE_URL` を設定してください。問い合わせ先は `src/site.ts` で管理します。
