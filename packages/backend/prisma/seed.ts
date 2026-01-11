import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.folder.deleteMany();

  console.log("Seeding...");

  // Helper to create children
  async function createChildren(
    parentId: string,
    count: number,
    prefix: string
  ) {
    for (let i = 1; i <= count; i++) {
      await prisma.folder.create({
        data: {
          name: `${prefix} - Sub ${i}`,
          parentId: parentId,
        },
      });
    }
  }

  // Level 1: Roots
  const roots = [];
  for (let i = 1; i <= 5; i++) {
    roots.push(
      await prisma.folder.create({ data: { name: `Root Folder ${i}` } })
    );
  }

  // Level 2 & 3
  for (const root of roots) {
    // Create 5 children for each root (Level 2)
    for (let j = 1; j <= 5; j++) {
      const l2 = await prisma.folder.create({
        data: { name: `L2-${j} (of ${root.name})`, parentId: root.id },
      });

      // Create 10 children for each Level 2 (Level 3)
      for (let k = 1; k <= 10; k++) {
        await prisma.folder.create({
          data: { name: `L3-${k} (of ${l2.name})`, parentId: l2.id },
        });
      }
    }
  }

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
