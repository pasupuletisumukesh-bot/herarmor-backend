const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// Add schedule
router.post("/add", async (req, res) => {
  const { location_name, latitude, longitude, start_time, end_time } = req.body;

  const { data, error } = await supabase
    .from("schedule")
    .insert([
      { location_name, latitude, longitude, start_time, end_time }
    ]);

  if (error) {
    return res.status(400).json({ error });
  }

  res.json({ message: "Schedule added", data });
});

module.exports = router;