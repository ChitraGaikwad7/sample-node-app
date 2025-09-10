const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World! 🚀 This is my sample Node.js application running on Ubuntu EC2!");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
