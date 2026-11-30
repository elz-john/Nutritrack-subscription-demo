import jsonServer from "json-server";
import path from "node:path";
import { fileURLToPath } from "node:url";
import cors from "cors";

// Get the current directory
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Create JSON Server
const server = jsonServer.create();

// Connect database
const router = jsonServer.router(
  path.join(__dirname, "../db.json")
);

// Enable CORS for GitHub Pages and local development
server.use(
  cors({
    origin: [
      "https://elz-john.github.io",
      "http://localhost:5173"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

// Default middleware
server.use(jsonServer.defaults());

// Parse JSON request bodies
server.use(jsonServer.bodyParser);

// Connect API routes
server.use(router);

// Render port configuration
const PORT = process.env.PORT || 5000;

// Start backend server
server.listen(PORT, "0.0.0.0", () => {
  console.log(`NutriTrack API running on port ${PORT}`);
});