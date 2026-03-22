const mongoose = require("mongoose");

const memorySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  category: {
    type: String,
enum: ["Travel","Family","Achievement","Friends","Self","Other"]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Memory", memorySchema);