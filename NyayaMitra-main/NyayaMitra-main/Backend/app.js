require("dotenv").config();
var express = require("express");
var path = require("path");
var cookieParser = require("cookie-parser");
var logger = require("morgan");
const cors = require("cors");
const mongoose = require("mongoose");
const fs = require("fs");
const Law = require("./models/Law");
// make sure this is at the very top

const { HfInference } = require("@huggingface/inference");

// Initialize Hugging Face AI (sanitize env var to handle accidental quotes/spaces)
const rawHFKey = process.env.HUGGINGFACE_API_KEY;
let hf = null;
if (rawHFKey && typeof rawHFKey === 'string') {
  const sanitized = rawHFKey.trim().replace(/^"|"$/g, '');
  try {
    hf = new HfInference(sanitized);
  } catch (e) {
    console.error('Failed to initialize Hugging Face:', e?.message || e);
    hf = null;
  }
}

if (!hf) console.warn("HUGGINGFACE_API_KEY missing/invalid. AI responses disabled.");

var indexRouter = require("./routes/index");
var usersRouter = require("./routes/users");
var chatRouter = require("./routes/chat");
var connectionsRouter = require("./routes/connections");
var nlpRouter = require("./routes/nlp");
var lawsRouter = require("./routes/laws");

var app = express();

app.use(logger("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

// Ensure uploads directory exists and serve static files from it
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use("/uploads", express.static(uploadsDir));
const allowedOrigins = [
  process.env.FRONTEND_URL || "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5174",
  "http://127.0.0.1:5174",
];
app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.indexOf(origin) !== -1) {
        return callback(null, true);
      }
      console.log("CORS blocked origin:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
  })
);
app.set("trust proxy", 1);

// MongoDB connection
const mongoUri =
  process.env.MONGODB_URI || "mongodb://localhost:27017/NyayaMitra";
mongoose.connect(mongoUri);

mongoose.connection.on("connected", () => {
  console.log("MongoDB connected");
  // Ensure text indexes for Law model exist
  Law.syncIndexes().catch((e) =>
    console.error("Failed to sync Law indexes:", e.message)
  );
});

mongoose.connection.on("error", (err) => {
  console.error("MongoDB connection error:", err);
});

app.set('mongoConnected', false);
mongoose.connection.on("connected", () => {
  app.set('mongoConnected', true);
});

// Allow health checks and auth endpoints to proceed even if DB is down; other routes will fail naturally
app.use((req, res, next) => {
  const allowedWithoutDB = ['/', '/users/login', '/users/signup'];
  const isAllowed = allowedWithoutDB.some(path => req.path === path);
  
  if (!isAllowed && !mongoose.connection.readyState) {
    return res.status(503).json({ error: "Database unavailable. Please ensure MongoDB is running." });
  }
  next();
});

app.use("/", indexRouter);
app.use("/users", usersRouter);
app.use("/chat", chatRouter);
app.use("/connections", connectionsRouter);
app.use("/nlp", nlpRouter);
app.use("/laws", lawsRouter);

module.exports = app;
