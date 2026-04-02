require("dotenv").config();

const scheduleRoutes = require("./routes/schedule");
const express = require("express");
const cors = require("cors");
const contactRoutes = require("./routes/contacts");
const alertRoutes = require("./routes/alerts");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/schedule", scheduleRoutes);
app.use("/contacts", contactRoutes);
app.use("/alerts", alertRoutes);

app.get("/", (req, res) => {
  res.send("HerArmor Backend Running 🚀");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});