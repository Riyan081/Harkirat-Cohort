import { PrismaClient } from "@prisma/client";
import express from "express";
import bcrypt from "bcrypt";

const app = express();
app.use(express.json());
const client = new PrismaClient();


app.post("/user",async (req,res)=>{
   const {username,password,age,city} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await client.user.create({
      data:{
        username: username,
        password: hashedPassword,
        age: age,
        city: city,
      }
    })
 })

app.get("/users", async (req, res) => {
  const users = await client.user.findMany();
  res.json({
    users,
  });
});

app.get("/todos/:id", async (req, res) => {
  const id = parseInt(req.params.id); // Ensure id is a number coz from params we receive a string 
  const todos = await client.user.findFirst({
    where: {
      id: id,
    },
    select: {
      todos: true, //when need all the todos of that user
    },
  });
  res.json({
    todos,
  });
});

app.listen(3000,()=>{
    console.log("Server is running on http://localhost:3000");
});

async function createUser() {
  await client.user.create({
    data: {
      username: "john_doe",
      password: "securepassword",
      age: 30,
      city: "New York",
    },
  });
}

async function deleteUser() {
  await client.user.delete({
    where: {
      username: "john_doe", // id:1
    },
  });
}

async function updateUser() {
  await client.user.update({
    where: {
      username: "john_doe",
    },
    data: {
      username: "john_doe_updated",
    },
  });
}

async function findUser() {
  const user = await client.user.findFirst({
    where: {
      id: 1,
    },
  });
}

async function findUsername() {
  const user = await client.user.findFirst({
    where: {
      id: 1,
    },
    select: {
      username: true, //when only need that specific thing
    },
  });
}

async function findtodo() {
  const todos = await client.user.findFirst({
    where: {
      id: 1,
    },
    include: {
      todos: true, //when need all the todos of that user
    },
  });
  console.log(todos);
}

findtodo();
