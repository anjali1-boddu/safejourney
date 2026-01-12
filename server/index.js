const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const authRoutes = require("./routes/auth");
const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.send("AEGIS Backend Running");
});

app.use("/api/auth", authRoutes); 
/*const journeyRoutes = require("./routes/journey");
app.use("/api/journey", journeyRoutes);
/*
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
*/
const PORT = process.env.PORT || 5000;
const journeyRoutes = require("./routes/journey");
app.use("/api/journey", journeyRoutes);

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

mongoose.set("strictQuery", false);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));
const checkEmergencies = require("./utils/emergencyChecker");

// run every 1 minute
setInterval(checkEmergencies, 60 * 1000);
