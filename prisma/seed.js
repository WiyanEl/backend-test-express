import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import prisma from '../lib/prisma';
import seedBanner from "./seeds/banner.seed";
import seedService from "./seeds/service.seed";
const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
async function main() {
    await prisma.banner.deleteMany();
    await prisma.service.deleteMany();
    await seedBanner();
    await seedService();
}
main()
    .then(async () => {
    await prisma.$disconnect();
    await pool.end();
    console.log('Data Seed Berhasil Disimpan');
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
});
