import express from "express";
import jwt from "jsonwebtoken";
import userModel from "../models/user.model.js";
import { authenticate } from "../middleware/auth.middleware.js";
import bcrypt from "bcrypt"

const app = express();
app.use(express.json());

app.get("/api", (req, res) => {
  res.status(200).json({
    message: "Welcome to the authentication API",
  });
});

app.post("/api/auth/register", async (req, res) => {
  const { email, name, password } = req.body;

  const user = await userModel.create({
    email,
    name,
    password:await bcrypt.hash(password,10)
  });

  const token = jwt.sign(
    { id: user._id },
    "676a5be5eafbd253093be92a7524072c540a82212442162e3e2e506e9cdcbdfcb96244ed99c4a647fa133398ff1d401cabb27594460fc2f6b98d36bc5d9e1e09",
  );

  res.status(201).json({
    message: "User created successfully",
    data: {
      user: {
        email,
        name,
        id: user._id,
      },
      token,
    },
  });
});

app.get("/api/auth/me", authenticate, async (req, res) => {
  
  console.log(req.user);

  return res.status(200).json({
    
  })
});


app.post("/api/auth/login",async (req,res)=>{
  const {email,password} = req.body
  const user = await userModel.findOne({
    email
  })
  const isValidPassword = bcrypt.compare(password,user.password)

  if(!isValidPassword){
    return res.status(400).json({
      message:"INvalid email or passwsod"
    })
  }

  const token = jwt.sign({
    id:user._id
  },process.env.JWT_SECRET)

  res.status(200).json({
    message:"user loggedIN successfuly",
    data:{
      user:{
        email:user.email,
        name:user.name
      }
    }
    ,token
  })

})

export default app;
