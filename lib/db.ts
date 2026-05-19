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

  const count = await connection.get('SELECT COUNT(*) as count FROM garments');
  if (count.count === 0) {
    const defaultGarments = [
      {
        id: '1',
        name: 'Classic White T-Shirt',
        category: 'tops',
        thumbnailUrl: '/garments/tshirt-white.png',
        description: 'A clean premium white cotton t-shirt',
      },
      {
        id: '2',
        name: 'Blue Denim Jacket',
        category: 'tops',
        thumbnailUrl: '/garments/jacket-blue.png',
        description: 'Classic vintage blue denim jacket',
      },
      {
        id: '3',
        name: 'Black Slim Jeans',
        category: 'bottoms',
        thumbnailUrl: '/garments/jeans-black.png',
        description: 'Slim fit stretchable black jeans',
      },
      {
        id: '4',
        name: 'Summer Floral Dress',
        category: 'dresses',
        thumbnailUrl: '/garments/dress-floral.png',
        description: 'Lightweight summer floral dress for outdoors',
      },
      {
        id: '5',
        name: 'Red Sports Hoodie',
        category: 'tops',
        thumbnailUrl: '/garments/hoodie-red.png',
        description: 'Athletic red sports hoodie with front pocket',
      }
    ];

    for (const item of defaultGarments) {
      await connection.run(
        'INSERT INTO garments (id, name, category, thumbnailUrl, description) VALUES (?, ?, ?, ?, ?)',
        [item.id, item.name, item.category, item.thumbnailUrl, item.description]
      );
    }
  }
}
