let express = require("express");
const fileRoute = require("./router/file.route");
let app = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Backend running succesfuly");
});

app.use("/file", fileRoute);
module.exports = app;
