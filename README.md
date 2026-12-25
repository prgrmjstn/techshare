# TechShare

技術記事を投稿して共有するアプリです。記事のタイトルや本文で検索できます。デモ用のログインをすると、記事の投稿や自分の記事の編集・削除ができます。本文はMarkdownで書けます。

## 公開URL

- [TechShareの公開サイト](https://techshare-nu.vercel.app/)
- [記事データのAPI](https://techshare-hn89.onrender.com/articles)

## 使用した技術

- ReactとVite：画面を部品に分けて作り、ブラウザで確認しながら開発するために使いました。
- React Router：記事一覧・詳細・投稿・編集の画面を切り替えるために使いました。
- react-markdown：記事本文と入力中のプレビューをMarkdownで表示するために使いました。
- JSON Server：記事の取得・追加・更新・削除ができるAPIを作るために使いました。

## 工夫したこと・苦労したこと

タイトルだけでなく本文でも検索できるようにしました。投稿の処理が終わるまで投稿ボタンを無効にして、同じ記事が二重で送られるのを防ぎました。

Renderでは起動時に `backend/public` が見つからずエラーになりました。ログを確認してフォルダをGitHubに追加し、公開URLで記事データが返ることを確認しました。

## ローカルでの起動方法

Node.jsとnpmを用意し、`techshare` フォルダで次を実行します。

```bash
npm --prefix backend ci
npm --prefix frontend ci
```

`frontend/.env.local` を作り、次の1行を入れます。

```dotenv
VITE_API_URL=http://localhost:3000
```

ターミナルを2つ開き、どちらも `techshare` フォルダで実行します。

1つ目でAPIを起動します。

```bash
npm --prefix backend start
```

2つ目でフロントエンドを起動します。

```bash
npm --prefix frontend run dev
```

ブラウザで [http://localhost:5173](http://localhost:5173) を開きます。
