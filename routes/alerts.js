const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// Log alert
router.post("/add", async (req, res) => {
  const { location, status } = req.body;

  const { data, error } = await supabase
    .from("alerts")
    .insert([{ location, status }]);

  if (error) {
    return res.status(400).json({ error });
  }

  res.json({ message: "Alert logged", data });
});

module.exports = router;