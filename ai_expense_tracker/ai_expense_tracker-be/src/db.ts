import { DatabaseSync } from "node:sqlite";

export const initDB = async (path: string) => {
    const database = new DatabaseSync(path)
    const query = `
        CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            description TEXT NOT NULL,
            amount REAL NOT NULL,
            date TEXT NOT NULL,
            category TEXT NOT NULL
        );
    `;
    database.exec(query);
    return database;
};