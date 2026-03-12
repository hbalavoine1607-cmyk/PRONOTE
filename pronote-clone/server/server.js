const http = require("http");
const socketio = require("socket.io");
const app = require("./app");

const server = http.createServer(app);
const io = socketio(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("Socket connecté:", socket.id);

  socket.on("joinRoom", (room) => {
    socket.join(room);
  });

  socket.on("sendMessage", (data) => {
    const { recipient } = data;
    io.to(recipient).emit("receiveMessage", data);
  });

  socket.on("newNotification", (notification) => {
    io.to(notification.userId).emit("notification", notification);
  });

  socket.on("disconnect", () => {
    console.log("Socket déconnecté:", socket.id);
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
