import express from "express";
import jwt from "jsonwebtoken";

const app = express();
app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the authentication API",
  });
});

app.post("/api/auth/register", (req, res) => {
  const { email, name, password } = req.body;

  const token = jwt.sign(
    { email, name },
    "676a5be5eafbd253093be92a7524072c540a82212442162e3e2e506e9cdcbdfcb96244ed99c4a647fa133398ff1d401cabb27594460fc2f6b98d36bc5d9e1e09",
  );

  res.status(201).json({
    message: "User created successfully",
    data: {
      user: {
        email,
        name,
      },
      token,
    },
  });
});

export default app;
