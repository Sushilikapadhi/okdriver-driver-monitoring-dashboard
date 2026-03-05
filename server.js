const express = require("express");
const http = require("http");
const socketio = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = socketio(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

app.post("/event", (req, res) => {
  const data = req.body;

  console.log("Event received:", data);

  io.emit("new_event", data);

  res.send("Event stored");
});

io.on("connection", (socket) => {
  console.log("Client connected");
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});