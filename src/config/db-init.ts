import { AppDataSource } from "./dbSource";


export const initDB = async () => {
  try {
    await AppDataSource.initialize();
    console.log(`Connected to DB: ${process.env.DB_DATABASE}`);
  } catch (err) {
    console.error("❌ Database connection error:", err);
    process.exit(1);
  }
};