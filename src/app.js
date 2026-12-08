const express = require("express");
const authRoutes = require("./routes/auth.route");
const urlRoutes = require("./routes/url.route");
const redirectRoutes = require("./routes/redirect.route");

const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "ShotLink API is running" });
});

app.use("/api/auth", authRoutes);
app.use("/api/urls", urlRoutes);
app.use("/", redirectRoutes);

module.exports = app;
