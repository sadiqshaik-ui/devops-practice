// index.js
const express = require("express");
const app = express();

// define a route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// run server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
