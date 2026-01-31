const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json()); // 🔴 MUST HAVE THIS

/* ROUTES */
app.use("/api/auth", authRoutes);

/* DB */
mongoose
  .connect("mongodb://127.0.0.1:27017/cms-rbac")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

/* SERVER */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
