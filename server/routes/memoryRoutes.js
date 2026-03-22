const express = require("express");
const router = express.Router();
const Memory = require("../models/memory");

// Add new memory
router.post("/add", async (req, res) => {
  try {

    const memory = new Memory(req.body);
    await memory.save();

    res.status(201).json(memory);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all memories
router.get("/", async (req, res) => {

  const memories = await Memory.find();
  res.json(memories);

});

module.exports = router;