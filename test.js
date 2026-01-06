const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Test server running!");
});

app.listen(8080, () => {
  console.log("Test server is running on port 8080");
});
