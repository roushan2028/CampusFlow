const express = require("express");

const app = express();

const cookieParser = require("cookie-parser");

const http = require("http");
const initializeSocket = require("./config/socket.js");

const server = http.createServer(app);

const bookingRoutes = require("./routes/bookingRoute.js");
const authRoutes = require("./routes/authRoutes.js");
const resourceRoutes = require("./routes/resourceRoute.js");
const notificationRoute = require("./routes/notificationRoute.js");
require("dotenv").config();

const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

const PORT = process.env.PORT || 5001;

const connectDB = require("./config/db.js");

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.send("Welcome to the Campus_ flow Backend");
});

app.get("/api", (req, res) => {
  return res.json({ Campus_flow: "Running" });
});

app.use("/api/booking", bookingRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/resources", resourceRoutes);
app.use("/api/notification", notificationRoute);

const startServer = async () => {
  await connectDB();

  const io = initializeSocket(server);

  app.set("io", io);

  server.listen(PORT, () => {
    console.log(`Server is running on the PORT ${PORT}`);
  });
};

startServer();
