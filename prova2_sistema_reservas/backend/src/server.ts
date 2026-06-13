import express from "express";
import path from "path";
import { connectDB } from "./config/database";
import routes from "./routes/routes";

const app = express();

app.use(express.json());

connectDB();

app.use(routes);

app.use(express.static(path.join(__dirname, "../../frontend")));

// Substitua a rota curinga no seu src/index.ts (ou server.ts)

app.get(/.*/, (_, res) => {
  res.sendFile(path.join(__dirname, "../../frontend", "index.html"));
});

app.listen(3000, () => {
  console.log("Abra o servidor clicando no link abaixo:");
  console.log("http://localhost:3000");
});