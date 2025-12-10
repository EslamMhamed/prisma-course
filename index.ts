import { PrismaClient } from "@prisma/client";
import express from "express";

const app = express();
const prisma = new PrismaClient()
app.use(express.json());

app.get("/users", async(_, res)=> {
  const users = await prisma.user.findMany({
    where: {
      nationality: {
        in:["Irish", "German", "Portuguese"]
      }
    }
  })
  res.json(users)
})

app.put("/users", async(_, res)=> {
  const updateUser = await prisma.user.update({
    where: {email : "perdo@example.com"},
    data :{
      age :35, isMarried: true
    }
  })
  res.json(updateUser)
})

app.put("/users", async(_, res)=> {
  const deleteUser = await prisma.user.delete({
    where: {age : {gt: 30}}
   
  })
  res.json(deleteUser)
})

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
