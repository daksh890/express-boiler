// typeorm.config.ts
import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  entities: ["./src/entities/**/*.ts"],
  migrations: ["./src/migrations/**/*.ts"],

  synchronize: false,
  logging: true,
});

export default AppDataSource;
