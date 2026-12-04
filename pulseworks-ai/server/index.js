require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");
const connectDB = require("./config/db");
const app = express();
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.get("/api/health", (_, res) =>
  res.json({ status: "ok", app: "PulseWorks AI" }),
);
app.use("/api/v1/auth", require("./routes/auth"));
app.use("/api/v1/tasks", require("./routes/tasks"));
app.use("/api/v1/admin", require("./routes/admin"));
app.use((err, req, res, next) => {
  if (err instanceof require("multer").MulterError)
    return res.status(err.code === "LIMIT_FILE_SIZE" ? 400 : 400).json({
      message:
        err.code === "LIMIT_FILE_SIZE"
          ? "File must be 5 MB or smaller"
          : err.message,
    });
  if (err)
    return res.status(400).json({ message: err.message || "Request error" });
  next();
});
const port = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(port, () => console.log(`PulseWorks API on ${port}`)))
  .catch((e) => {
    console.error("Mongo connection failed:", e.message);
    process.exit(1);
  });
