import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { Server } from "socket.io";
import { createServer } from "http";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const server = createServer(app);
  const io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });
  const PORT = 3000;

  // Real-time game logic
  const gameRooms: Record<string, any> = {};

  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("join-room", (roomId) => {
      socket.join(roomId);
      console.log(`User ${socket.id} joined room ${roomId}`);
      
      // Initialize room if not exists
      if (!gameRooms[roomId]) {
        gameRooms[roomId] = { players: {} };
      }
      
      gameRooms[roomId].players[socket.id] = {
        id: socket.id,
        x: Math.random() * 800,
        y: Math.random() * 600,
        score: 0
      };

      io.to(roomId).emit("room-state", gameRooms[roomId]);
    });

    socket.on("player-move", ({ roomId, x, y }) => {
      if (gameRooms[roomId] && gameRooms[roomId].players[socket.id]) {
        gameRooms[roomId].players[socket.id].x = x;
        gameRooms[roomId].players[socket.id].y = y;
        socket.to(roomId).emit("player-moved", { id: socket.id, x, y });
      }
    });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
      // Clean up player from rooms
      for (const roomId in gameRooms) {
        if (gameRooms[roomId].players[socket.id]) {
          delete gameRooms[roomId].players[socket.id];
          io.to(roomId).emit("player-left", socket.id);
        }
      }
    });
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
