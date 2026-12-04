import mysql from "mysql2/promise";
import "dotenv/config";

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "zeedoshop",
  password: process.env.DB_PASSWORD || "ZeedoPass2026!",
  database: process.env.DB_NAME || "zeedoshop",
  waitForConnections: true,
  connectionLimit: 10,
});