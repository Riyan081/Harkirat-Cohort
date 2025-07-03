const express = require("express");
const { UserModel, TodoModel } = require("./db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const { z } = require("zod");
require("dotenv").config();


mongoose.connect(
  process.envMONGODB_URI);
const app = express();
app.use(express.json());


app.post("/signup", async (req, res) => {
  const requireBody = z.object({
    email: z.string().email().max(50),
    password: z.string().min(6).max(50),
    name: z.string().min(1).max(50),
  });

  //const parseData = requireBody.parse(req.body);
  const pasrseDataWithSuccess = requireBody.safeParse(req.body);

  if (!pasrseDataWithSuccess.success) {
    return res.status(400).json({
      message: "Invalid input",
      errors: pasrseDataWithSuccess.error.errors,
    });
  }
  //req.body
  // {email: string, password: string, name: string}
  // input validation using zod

  try {
    const email = req.body.email;
    const password = req.body.password;
    const name = req.body.name;

    const hashedPassword = await bcrypt.hash(password, 5);

    const p = await UserModel.create({
      email: email,
      password: hashedPassword,
      name: name,
    });

    if (!p) {
      return res.status(500).send("Error creating user");
    }

    res.json({
      message: "You are signed up",
      user: p,
    });
  } catch (e) {
    console.log("Error While putting in DB");
  }
});

app.post("/signin", async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;

  const user = await UserModel.findOne({
    email: email,
  });

  if (!user) {
    return res.status(400).send("Invalid email or password");
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(400).send("Invalid email or password");
  }

  console.log(user);

  if (passwordMatch) {
    console.log({ id: user._id.toString() });
    const token = jwt.sign({ id: user._id.toString() }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.json({
      message: "You are logged in",
      token: token,
    });
  }
});

app.post("/todo", auth, async (req, res) => {
  const userId = req.userId;
  const title = req.body.title;
  if (!title) {
    return res.status(400).send("Title is required");
  }

  const todo = await TodoModel.create({
    title: title,
    done: false,
    userId: userId,
  });

  console.log(todo);

  res.json({
    message: "Todo created successfully",
    userId: req.userId,
    todo: todo,
  });
});

app.get("/todo", auth, async (req, res) => {
  const userId = req.userId;
  const user = await TodoModel.find({ userId: userId });
  if (!user) {
    return res.status(404).send("No todos found for this user");
  }
  res.json({
    todos: user,
  });
});

function auth(req, res, next) {
  const token = req.headers.token;
  if (!token) {
    return res.status(401).send("Access denied. No token provided.");
  }

  const decodeData = jwt.verify(token, process.env.JWT_SECRET);
  if (!decodeData) {
    return res.status(400).send("Invalid token");
  }

  req.userId = decodeData.id;
  next();
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server is running on port " + PORT);
});
