import { PrismaClient } from "@prisma/client";

const client = new PrismaClient();

async function createDummyUsers() {
  try {
    console.log("🌱 Starting database seeding...");
    
    const user = await client.user.create({
      data: {
        username: "dummyUser2",
        age: 25,
        password: "dummyPassword",
        city: "dummyCity",
        todos: {
          create: [  // Array of todos
            {
              title: "Buy groceries",
              description: "Get milk, bread, and eggs",
              completed: false
            },
            {
              title: "Walk the dog",
              description: "Take Max for a 30-minute walk",
              completed: false
            },
            {
              title: "Complete project",
              description: "Finish the React todo app",
              completed: true
            }
          ]
        }
      }
    });
    
    console.log("✅ User created:", user);
    console.log("🎉 Database seeding completed successfully!");
    
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  } finally {
    await client.$disconnect();
  }
}

// Actually call the function!
createDummyUsers()
  .catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
  });