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
})


app.listen(4000, () => {
  console.log("Server running on port 4000");
});
