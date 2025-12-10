import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function seed() {
    
  await prisma.user.createMany({
    data: [
      { name: "Ali", email: "ali@yahoo.com" },
      { name: "eslam", email: "eslam@yahoo.com" },
    ],
  });
}

seed()
  .then(() => prisma.$disconnect())
  .catch((err) => {
    console.error("Error seeding database:", err);
    return prisma.$disconnect();
  });
