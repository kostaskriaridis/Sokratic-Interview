import { DatabaseSync } from "node:sqlite";

// Путь к файлу БД. По умолчанию data.db в рабочей директории сервера.
// ":memory:" — для in-memory БД (например, в тестах).
const DB_PATH = process.env.DATABASE_PATH ?? "data.db";

export const db = new DatabaseSync(DB_PATH);

// Рекомендуемые прагмы для серверного использования:
// WAL — параллельные чтения во время записи; foreign_keys — включить внешние ключи.
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

/**
 * Инициализация схемы. Сюда добавляйте свои CREATE TABLE IF NOT EXISTS ...
 * Вызывается один раз при старте сервера.
 */
export function initSchema(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS presentations (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT NOT NULL,
      markdown   TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}
