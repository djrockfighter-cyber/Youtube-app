import express from "express";
import { createServer as createViteServer } from "vite";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Ensure uploads directory exists
const uploadsDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// In-memory video store (for multi-user visibility)
let videos: any[] = [];

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

app.use(express.json());
app.use("/uploads", express.static(uploadsDir));

// API Routes
app.get("/api/videos", (req, res) => {
  res.json(videos);
});

app.post("/api/upload", upload.single("video"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const { title, description, channelName, channelAvatar, category } = req.body;
  
  const newVideo = {
    id: Date.now().toString(),
    title: title || req.file.originalname,
    thumbnail: `https://picsum.photos/seed/${Date.now()}/1280/720`,
    videoUrl: `/uploads/${req.file.filename}`,
    channelName: channelName || "Anonymous",
    channelAvatar: channelAvatar || "https://picsum.photos/seed/user/100/100",
    views: "0 views",
    postedAt: "Just now",
    duration: "0:00",
    category: category || "All",
    description: description || "",
    isLocal: true,
  };

  videos = [newVideo, ...videos];
  res.status(201).json(newVideo);
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
