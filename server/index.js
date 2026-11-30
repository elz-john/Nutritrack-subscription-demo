import jsonServer from "json-server";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const server = jsonServer.create();

const router = jsonServer.router(
  path.join(__dirname, "../db.json")
);

server.use(jsonServer.defaults());
server.use(jsonServer.bodyParser);
server.use(router);

const PORT = process.env.PORT || 5000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`NutriTrack API running on port ${PORT}`);
});