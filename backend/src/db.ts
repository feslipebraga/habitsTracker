import Database from "better-sqlite3";

export const db = new Database(process.env.DB_PATH ?? "habits.db");

db.exec(`
    CREATE TABLE IF NOT EXISTS habits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL 
    )
`);
