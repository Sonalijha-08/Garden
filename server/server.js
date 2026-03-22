const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/Garden")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("Memory Garden API Running");
});

app.use("/api/memories", require("./routes/memoryRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
