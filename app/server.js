import express from "express";
const app = express();

//環境変数で指定したport番号、指定がなければ3000番ポート
const port = process.env.PORT || 3000;

//①http://localhost:8000/app/healthにアクセス成功するとstatus:"ok"を返す
app.get("/health", (_req, res) => res.json({ status: "ok" }));

//②http://localhost:8000/app/api/healthzにアクセス成功すると"hello from app"を返す
app.get("/api/healthz", (_req, res) => res.json({ message: "hello from app" }));

app.listen(port, () => console.log(`app listening on ${port}`));
