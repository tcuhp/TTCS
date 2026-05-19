import { NextRequest, NextResponse } from 'next/server';
import { getDBConnection, initDB } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    await initDB();
    const db = await getDBConnection();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');

    let garments;
    if (category) {
      garments = await db.all('SELECT * FROM garments WHERE category = ?', [category]);
    } else {
      garments = await db.all('SELECT * FROM garments');
    }

    return NextResponse.json({
      garments,
      total: garments.length,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve garments' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await initDB();
    const db = await getDBConnection();
    const { name, category, thumbnailUrl, description } = await request.json();

    if (!name || !category || !thumbnailUrl) {
      return NextResponse.json({ error: 'Name, category, and thumbnailUrl are required' }, { status: 400 });
    }

    const id = Date.now().toString();
    const newGarment = { id, name, category, thumbnailUrl, description: description || '' };

    await db.run(
      'INSERT INTO garments (id, name, category, thumbnailUrl, description) VALUES (?, ?, ?, ?, ?)',
      [id, name, category, thumbnailUrl, newGarment.description]
    );

    return NextResponse.json(newGarment, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create garment' }, { status: 500 });
  }
}
