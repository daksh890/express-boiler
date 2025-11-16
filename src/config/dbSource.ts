import { DataSource } from "typeorm";
import dotenv from "dotenv";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,

  // ============================================================
  // POOLING (equivalent to pg.Pool)
  // ============================================================
  extra: {
    max: Number(process.env.DB_MAX_POOL) || 20,              // Same as pg max
    idleTimeoutMillis: Number(process.env.DB_IDLE_TIMEOUT) || 30000,
    connectionTimeoutMillis: Number(process.env.DB_CONN_TIMEOUT) || 2000,
  },

  // ============================================================
  // Project Structure
  // ============================================================
  synchronize: false,                                        // Always false in production
  logging: true,
  entities: ["./src/entities/**/*.ts"],
  migrations: ["./src/migrations/**/*.ts"],
});
