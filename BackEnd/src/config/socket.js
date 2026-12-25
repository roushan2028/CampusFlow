const { Server } = require("socket.io");
const jwt = require("jsonwebtoken");
const cookie = require("cookie");
const User = require("../model/user.js");

const initializeSocket = (server) => {
  const io = new Server(server, {
    cors: {
      origin: "http://localhost:5173",
      credentials: true,
    },
  });

  io.use(async (socket, next) => {
    try {

      const rawCookies = socket.handshake.headers.cookie;

      if (!rawCookies) {
        return next(new Error("Authentication Error"));
      }

      const cookies = cookie.parseCookie(rawCookies);
      const token = cookies.token;


      if (!token) {
        return next(new Error("Token Not Found"));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const user = await User.findById(decoded.id).select("-password");

      if (!user) {
        return next(new Error("User Not Found"));
      }

      socket.user = user;

      next();
    } catch (error) {
      console.log("Socket authentication failed:", error.message);
      next(new Error("Invalid or expired token"));
    }
  });

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    const roomName = `user:${socket.user._id}`;

    socket.join(roomName);
    console.log("Socket join  room ", roomName);

    io.to(roomName).emit("campus-announcement", `Hello ${socket.id}`);

    socket.on("hello-server", (message) => {
      console.log(message);
    });

    socket.on("send-announcement", (message) => {
      console.log(message);
      socket.broadcast.emit("campus-announcement", message);
    });

    socket.emit("server-response", "Hello-FrontEnd");

    socket.on("disconnect", () => {
      console.log("Connection disconnected Successfully", socket.id);
    });
  });

  return io;
};

module.exports = initializeSocket;
