const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/register", (req, res) => {
  const user = req.body;

  let users = [];
  if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json"));
  }

  users.push(user);
  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.send("User registered");
});

app.listen(3000, () => console.log("Server running on port 3000"));