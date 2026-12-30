const express = require("express");
const cors = require("cors");
const internshipRoutes = require("./routes/internships");
const { notFound, errorHandler } = require("./middleware/errors");

const app = express();
app.use(cors({
  origin: process.env.CORS_ORIGIN || "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "Internship Hub API is running." });
});
app.use("/api/internships", internshipRoutes);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
