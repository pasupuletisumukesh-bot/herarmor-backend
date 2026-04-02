const express = require("express");
const router = express.Router();
const supabase = require("../supabaseClient");

// Add contact
router.post("/add", async (req, res) => {
  const { name, phone } = req.body;

  const { data, error } = await supabase
    .from("contacts")
    .insert([{ name, phone }]);

  if (error) {
    return res.status(400).json({ error });
  }

  res.json({ message: "Contact added", data });
});

module.exports = router;