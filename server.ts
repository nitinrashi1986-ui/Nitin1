import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Data for EverScroll
  const users = [
    { id: "u1", username: "neon_dancer", name: "Sarah Neon", bio: "Dancing through the digital age.", followers: "1.2M", avatar: "S" },
    { id: "u2", username: "abstract_art", name: "Alex Abstract", bio: "Pixels and paint.", followers: "850k", avatar: "A" },
    { id: "u3", username: "nature_lover", name: "Forest Green", bio: "Earth first. 🌿", followers: "3.4M", avatar: "F" },
    { id: "u4", username: "tech_guru", name: "Code Master", bio: "Building the future, one line at a time.", followers: "500k", avatar: "C" },
    { id: "u5", username: "foodie_vibes", name: "Chef Joy", bio: "Eating my way around the world.", followers: "2.1M", avatar: "J" },
  ];

  const posts = [
    {
      id: "1",
      type: "video",
      url: "https://assets.mixkit.co/videos/preview/mixkit-girl-in-neon-light-dancing-40030-large.mp4",
      author: "neon_dancer",
      caption: "Vibing in the dark #neon #dance #vibes",
      likes: 1200,
      comments: 45,
      category: "dance",
      tags: ["neon", "dance", "vibes"]
    },
    {
      id: "2",
      type: "image",
      url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop",
      author: "abstract_art",
      caption: "Digital dreams. #art #abstract #digital",
      likes: 850,
      comments: 12,
      category: "art",
      tags: ["art", "abstract", "digital"]
    },
    {
      id: "3",
      type: "video",
      url: "https://assets.mixkit.co/videos/preview/mixkit-tree-with-yellow-leaves-low-angle-shot-1471-large.mp4",
      author: "nature_lover",
      caption: "Autumn is here! 🍂 #nature #autumn",
      likes: 3400,
      comments: 89,
      category: "nature",
      tags: ["nature", "autumn"]
    },
    {
      id: "4",
      type: "video",
      url: "https://assets.mixkit.co/videos/preview/mixkit-man-dancing-under-a-street-light-at-night-40034-large.mp4",
      author: "neon_dancer",
      caption: "Street lights and beats. #dance #night",
      likes: 2100,
      comments: 67,
      category: "dance",
      tags: ["dance", "night"]
    },
    {
      id: "5",
      type: "image",
      url: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
      author: "tech_guru",
      caption: "Retro tech vibes. 🕹️ #tech #retro",
      likes: 1500,
      comments: 34,
      category: "tech",
      tags: ["tech", "retro"]
    }
  ];

  app.get("/api/posts", (req, res) => {
    // Recommendation Algorithm: Sort by engagement (likes + comments * 2)
    const recommended = [...posts].sort((a, b) => {
      const scoreA = a.likes + (a.comments * 2);
      const scoreB = b.likes + (b.comments * 2);
      return scoreB - scoreA;
    });
    res.json(recommended);
  });

  app.get("/api/trending", (req, res) => {
    const trending = [...posts].sort((a, b) => b.likes - a.likes).slice(0, 5);
    res.json(trending);
  });

  app.get("/api/search", (req, res) => {
    const query = (req.query.q as string || "").toLowerCase();
    
    const matchedUsers = users.filter(u => 
      u.username.toLowerCase().includes(query) || 
      u.name.toLowerCase().includes(query)
    );

    const matchedPosts = posts.filter(p => 
      p.caption.toLowerCase().includes(query) || 
      p.author.toLowerCase().includes(query) ||
      p.tags.some(t => t.toLowerCase().includes(query))
    );

    res.json({ users: matchedUsers, posts: matchedPosts });
  });

  app.get("/api/activities", (req, res) => {
    const activities = [
      { id: "a1", type: "like", user: "neon_dancer", target: "your post", time: "2m ago" },
      { id: "a2", type: "follow", user: "abstract_art", target: "you", time: "15m ago" },
      { id: "a3", type: "comment", user: "tech_guru", target: "your reel", time: "1h ago", text: "Amazing logic! 🔥" },
      { id: "a4", type: "mention", user: "nature_lover", target: "a post", time: "3h ago" },
    ];
    res.json(activities);
  });

  app.get("/api/new-reels", (req, res) => {
    const newReels = posts.filter(p => p.type === 'video').slice(0, 5);
    res.json(newReels);
  });

  app.post("/api/sync", (req, res) => {
    const { queue } = req.body;
    console.log("Syncing offline actions:", queue);
    // In a real app, we would process these actions (likes, comments, etc.)
    res.json({ status: "success", syncedCount: queue.length });
  });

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
    console.log(`EverScroll Server running on http://localhost:${PORT}`);
  });
}

startServer();
