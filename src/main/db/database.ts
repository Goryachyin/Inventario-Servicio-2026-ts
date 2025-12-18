import Database from "better-sqlite3";
import path from 'path';
import { app } from 'electron';

const dbPath = path.join(app.getPath('userData'), 'inventario_almacen.db');
export const db = new Database(dbPath);

db.pragma('journal_mode = WAL');