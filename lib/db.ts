import sqlite3 from 'sqlite3';
import { open, Database } from 'sqlite';
import path from 'path';

let db: Database | null = null;

export async function getDBConnection(): Promise<Database> {
  if (db) return db;

  const dbPath = path.resolve(process.cwd(), 'arfit.db');

  db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  return db;
}

async function ensureColumn(
  connection: Database,
  table: string,
  column: string,
  definition: string
) {
  const columns = await connection.all(`PRAGMA table_info(${table})`);
  const exists = columns.some((col: { name: string }) => col.name === column);

  if (!exists) {
    await connection.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

export async function initDB() {
  const connection = await getDBConnection();

  await connection.exec(`
    CREATE TABLE IF NOT EXISTS garments (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      thumbnailUrl TEXT NOT NULL,
      description TEXT
    )
  `);

  await ensureColumn(connection, 'garments', 'slot', "TEXT DEFAULT 'shirt'");
  await ensureColumn(connection, 'garments', 'unityItemId', "TEXT DEFAULT ''");
  await ensureColumn(connection, 'garments', 'isActive', 'INTEGER DEFAULT 1');
  await ensureColumn(connection, 'garments', 'color', "TEXT DEFAULT '#6366f1'");

  // Tắt các dữ liệu mẫu cũ nếu còn tồn tại từ seed trước.
  await connection.run(`
    UPDATE garments
    SET isActive = 0
    WHERE unityItemId = ''
       OR category IN ('tops', 'bottoms', 'dresses')
  `);

  const defaultGarments = [
    {
      id: 'outfit_01',
      name: 'Outfit 01',
      category: 'outfit',
      slot: 'outfit',
      unityItemId: 'outfit_01',
      thumbnailUrl: '/garments/outfit_01.png',
      description: 'Full set 01',
      color: '#6366f1',
      isActive: 1,
    },
    {
      id: 'outfit_02',
      name: 'Outfit 02',
      category: 'outfit',
      slot: 'outfit',
      unityItemId: 'outfit_02',
      thumbnailUrl: '/garments/outfit_02.png',
      description: 'Full set 02',
      color: '#10b981',
      isActive: 1,
    },
    {
      id: 'shirt_01',
      name: 'Shirt 01',
      category: 'shirt',
      slot: 'shirt',
      unityItemId: 'shirt_01',
      thumbnailUrl: '/garments/shirt_01.png',
      description: 'Shirt 01',
      color: '#3b82f6',
      isActive: 1,
    },
    {
      id: 'shirt_02',
      name: 'Shirt 02',
      category: 'shirt',
      slot: 'shirt',
      unityItemId: 'shirt_02',
      thumbnailUrl: '/garments/shirt_02.png',
      description: 'Shirt 02',
      color: '#8b5cf6',
      isActive: 1,
    },
    {
      id: 'shirt_03',
      name: 'Shirt 03',
      category: 'shirt',
      slot: 'shirt',
      unityItemId: 'shirt_03',
      thumbnailUrl: '/garments/shirt_03.png',
      description: 'Shirt 03',
      color: '#06b6d4',
      isActive: 1,
    },
    {
      id: 'pant_01',
      name: 'Pant 01',
      category: 'pant',
      slot: 'pant',
      unityItemId: 'pant_01',
      thumbnailUrl: '/garments/pant_01.png',
      description: 'Pant 01',
      color: '#f59e0b',
      isActive: 1,
    },
    {
      id: 'pant_02',
      name: 'Pant 02',
      category: 'pant',
      slot: 'pant',
      unityItemId: 'pant_02',
      thumbnailUrl: '/garments/pant_02.png',
      description: 'Pant 02',
      color: '#84cc16',
      isActive: 1,
    },
    {
      id: 'pant_03',
      name: 'Pant 03',
      category: 'pant',
      slot: 'pant',
      unityItemId: 'pant_03',
      thumbnailUrl: '/garments/pant_03.png',
      description: 'Pant 03',
      color: '#a855f7',
      isActive: 1,
    },
    {
      id: 'outfit_03',
      name: 'Outfit 03',
      category: 'outfit',
      slot: 'outfit',
      unityItemId: 'outfit_03',
      thumbnailUrl: '/garments/outfit_03.png',
      description: 'Full set 03',
      color: '#f43f5e',
      isActive: 1,
    },
    {
      id: 'shirt_04',
      name: 'Shirt 04',
      category: 'shirt',
      slot: 'shirt',
      unityItemId: 'shirt_04',
      thumbnailUrl: '/garments/shirt_04.png',
      description: 'Shirt 04',
      color: '#ec4899',
      isActive: 1,
    },
    {
      id: 'pant_04',
      name: 'Pant 04',
      category: 'pant',
      slot: 'pant',
      unityItemId: 'pant_04',
      thumbnailUrl: '/garments/pant_04.png',
      description: 'Pant 04',
      color: '#14b8a6',
      isActive: 1,
    },
  ];

  for (const item of defaultGarments) {
    await connection.run(
      `
      INSERT INTO garments (
        id,
        name,
        category,
        slot,
        unityItemId,
        thumbnailUrl,
        description,
        color,
        isActive
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        category = excluded.category,
        slot = excluded.slot,
        unityItemId = excluded.unityItemId,
        thumbnailUrl = excluded.thumbnailUrl,
        description = excluded.description,
        color = excluded.color,
        isActive = excluded.isActive
      `,
      [
        item.id,
        item.name,
        item.category,
        item.slot,
        item.unityItemId,
        item.thumbnailUrl,
        item.description,
        item.color,
        item.isActive,
      ]
    );
  }
}