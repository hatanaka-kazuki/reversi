# Reversi

React 19、strict TypeScript、Vite、Tailwind CSS で作った8×8のリバーシ PWA。初回は黒が自分、白が CPU。「新しい対局」で同じ端末での二人対戦も選べます。置けない手番は自動パスし、双方が置けなくなると終局します。

## 開発と検証

Node.js 24 と pnpm 11.25.0 を使用します。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Service Worker は本番ビルドで有効になります。サブパスの検証には以下を実行します。

```sh
export BASE_PATH=/reversi/
pnpm test
pnpm build
pnpm exec playwright install chromium webkit
pnpm e2e
pnpm preview
```

プレビューの /reversi/ にアクセスし、初回キャッシュ完了後にオフラインで再読み込みしてください。更新時は新しい Service Worker が古いキャッシュを整理します。再読み込みで新しい画面が反映されます。

## GitHub Pages への公開

1. GitHub にプロジェクト用リポジトリを作成し、Settings → Pages → Source で GitHub Actions を選択します。
2. このディレクトリをリポジトリのルートとして main に push します。
3. Actions の Pages で単体テスト、型チェックとビルド、ブラウザテストが成功すると自動公開されます。公開 URL は https://OWNER.github.io/REPOSITORY/ です。Settings → Pages で HTTPS を有効にします。

リポジトリ名から BASE_PATH を決定します。独自ドメインのルートに置く場合は workflow の BASE_PATH を / に変更します。

## インストール

- iPhone・iPad は Safari で公開 URL を開き、共有 → ホーム画面に追加 → 追加。「Web アプリとして開く」が表示される場合はオンにします。
- Android は Chrome のメニューから「ホーム画面に追加」または「インストール」を選びます。
- PC は対応ブラウザのアドレスバーからインストールできます。

## 構成と保存

src/features/game に純粋なルールと評価関数を置き、CPU の探索は Worker で実行します。着手は engine の move に集約し、将来ネットワーク経由でも同じ判定を利用できます。src/storage は進行状況、履歴、色別成績、設定を localStorage に version 1 としてまとめて保存します。未知のバージョンには書き込みません。端末間の同期はなく、サイトデータを消去すると記録も消えます。
