const express = require("express");

const app = express();

app.use(express.json()); //middle ware to

let port = 3000;

let users = [];

//create
app.post("/create", (req, res) => {
  let body = req.body;
  users.push(body);
  res.send(body);
});

//read
app.get("/", (req, res) => {
  res.send(users);
});

// delete
app.delete("/delete/:id", (req, res) => {
  let { id } = req.params;
  users = users.filter((val) => val.id !== id);
  res.send(`user deleted successfully ${users}`);
});

// update
app.put("/update/:id", (req, res) => {
  let { id } = req.params;
  let { name } = req.body;
  let user = users.map((val) => (val.id === id ? { ...val, name } : val));
  res.send(user);
});

app.listen(port, () => {
  console.log(`server is running on ${port}`);
});
