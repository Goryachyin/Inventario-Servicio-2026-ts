import { db } from './database';


export function runMigrations() {
db.exec(`
    CREATE TABLE IF NOT EXISTS productos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        descripcion TEXT DEFAULT "Sin descripción",
        tipoUnidades TEXT NOT NULL,
        cantidad REAL NOT NULL DEFAULT 0,
        creado_en TEXT DEFAULT CURRENT_TIMESTAMP
    );
    `);
}