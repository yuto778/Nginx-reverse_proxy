# Nginx & Node.js リバースプロキシ実践リポジトリ

これは、Nginx をリバースプロキシとして Node.js アプリケーションの前に配置する、基本的な構成を学習・実践するためのリポジトリです。

## 概要

Docker Compose を使い、以下の 2 つのサービスを起動します。

- **`web` (Nginx)**: 外部からのリクエストを受け付ける Web サーバー。静的コンテンツの配信と、`/app/`以下へのアクセスをバックエンドへ転送するリバースプロキシの役割を担います。
- **`app` (Node.js)**: Express で実装されたシンプルな API サーバー。バックエンドとして動作します。

## ディレクトリ構成

```
.
├── README.md
├── app/
│   ├── Dockerfile      # Node.jsアプリのコンテナ定義
│   ├── package.json
│   └── server.js       # Expressサーバー本体
├── docker-compose.yml  # Dockerコンテナの構成定義
├── nginx/
│   └── conf.d/
│       └── app.conf    # Nginxの設定ファイル
└── site/
    └── index.html      # Nginxが配信する静的ページのサンプル
```

## 前提条件

- Docker Desktop
- Docker Compose

上記がローカル環境にインストールされている必要があります。

## 使い方

1.  **リポジトリをクローンします。**

2.  **Docker コンテナを起動します。**
    ターミナルで以下を実行してください。

    ```bash
    docker compose up --build -d
    ```

    - `--build`: イメージを再ビルドします。
    - `-d`: バックグラウンドでコンテナを起動します。

3.  **動作確認**
    ブラウザや`curl`コマンドで、各エンドポイントの動作を確認します。

    - **Nginx による静的ページの表示**
      ブラウザで `http://localhost:8000` にアクセスします。
      `site/index.html` の内容が表示されれば成功です。

    - **Nginx 自身のヘルスチェック**

      ```bash
      curl http://localhost:8000/healthz
      ```

      **期待する応答:** `ok`

    - **Node.js アプリへのリバースプロキシ (1)**

      ```bash
      curl http://localhost:8000/app/health
      ```

      **期待する応答:** `{"status":"ok"}`

    - **Node.js アプリへのリバースプロキシ (2)**
      ```bash
      curl http://localhost:8000/app/api/healthz
      ```
      **期待する応答:** `{"message":"hello from app"}`

## コンテナの停止

プロジェクトを終了する際は、以下のコマンドを実行してコンテナを停止・削除します。

```bash
docker compose down
```
