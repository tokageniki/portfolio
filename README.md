# Kazuki Nagata — Portfolio

長田一輝（Kazuki Nagata）のポートフォリオサイトです。  
Next.js（静的エクスポート）・TypeScript・Tailwind CSS v4 で構築し、**Cloudflare Workers（Static Assets）** で配信しています。

## Tech Stack

- **Framework**: Next.js 15 (`output: "export"`) / React 19 / TypeScript
- **Styling**: Tailwind CSS v4 + Self-hosted Fontsource (`Noto Sans JP`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Icons**: Lucide React
- **Hosting**: Cloudflare Workers Static Assets (`wrangler.jsonc`)

## Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npx tsc --noEmit
npm run lint
npm run build
```

ビルドすると静的ファイル一式が `out/` に出力されます。

## Deploy to Cloudflare Workers

Cloudflare ダッシュボードから GitHub リポジトリを連携して自動デプロイできます。

- **Build command**: `npm run build`
- **Deploy command**: `npx wrangler deploy`
- **Root directory**: `/`（空欄のまま）

独自ドメインを設定した場合は、環境変数 `NEXT_PUBLIC_SITE_URL`（例: `https://example.com`）を追加すると OGP メタデータの URL が自動で反映されます。
