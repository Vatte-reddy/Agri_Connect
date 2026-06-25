require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// ── CORS ─────────────────────────────────────────────────────────────────────
// Use a function so we can allow ALL *.vercel.app preview/prod domains + localhost.
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (curl, Postman, server-to-server)
      if (!origin) return callback(null, true);

      const allowed =
        origin === "http://localhost:3000" ||
        origin === "http://localhost:5173" ||
        /^https:\/\/.*\.vercel\.app$/.test(origin); // any *.vercel.app

      if (allowed) {
        callback(null, true);
      } else {
        callback(new Error(`CORS: origin ${origin} not allowed`));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Handle preflight for all routes explicitly
app.options("*", cors());

// ── Fix double-slash URLs (caused by trailing slash in VITE_BACK_END) ─────────
app.use((req, _res, next) => {
  if (req.url.startsWith("//")) {
    req.url = req.url.replace(/^\/+/, "/");
  }
  next();
});

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// ── Routes ────────────────────────────────────────────────────────────────────
app.use("/auth", require("../routes/authRoutes"));
app.use("/users", require("../routes/userRoutes"));
app.use("/crops", require("../routes/cropRoutes"));
app.use("/orders", require("../routes/orderRoutes"));
app.use("/payments", require("../routes/paymentRoutes"));
app.use("/logistics", require("../routes/logisticsRoutes"));
app.use("/admin", require("../routes/adminRoutes"));
app.use("/discussions", require("../routes/discussionRoutes"));
app.use("/requirements", require("../routes/requirementRoutes"));
app.use("/mandi", require("../routes/mandiRoutes"));
app.use("/equipments", require("../routes/equipmentRoutes"));

// Health check
app.get("/", (req, res) => {
  res.json({ status: "AgriConnect API is running ✅" });
});

// ── MongoDB (serverless-safe: reuses connection across warm invocations) ──────
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
};

// ── Vercel serverless handler ─────────────────────────────────────────────────
module.exports = async (req, res) => {
  await connectDB();
  return app(req, res);
};
