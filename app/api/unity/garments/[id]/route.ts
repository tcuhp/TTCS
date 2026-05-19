import { NextRequest, NextResponse } from 'next/server';
import { getDBConnection, initDB } from '@/lib/db';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initDB();
    const db = await getDBConnection();
    const { id } = await params;

    const garment = await db.get('SELECT * FROM garments WHERE id = ?', [id]);
    if (!garment) {
      return NextResponse.json({ error: 'Garment not found' }, { status: 404 });
    }

    return NextResponse.json(garment);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve garment' }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initDB();
    const db = await getDBConnection();
    const { id } = await params;
    const body = await request.json();

    const fields: string[] = [];
    const values: any[] = [];

    if (body.name) {
      fields.push('name = ?');
      values.push(body.name);
    }
    if (body.category) {
      fields.push('category = ?');
      values.push(body.category);
    }
    if (body.thumbnailUrl) {
      fields.push('thumbnailUrl = ?');
      values.push(body.thumbnailUrl);
    }
    if (body.description !== undefined) {
      fields.push('description = ?');
      values.push(body.description);
    }

    if (fields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    values.push(id);
    const result = await db.run(`UPDATE garments SET ${fields.join(', ')} WHERE id = ?`, values);
    
    if ((result.changes ?? 0) === 0) {
      return NextResponse.json({ error: 'Garment not found or no changes made' }, { status: 404 });
    }

    const updatedGarment = await db.get('SELECT * FROM garments WHERE id = ?', [id]);
    return NextResponse.json(updatedGarment);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update garment' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await initDB();
    const db = await getDBConnection();
    const { id } = await params;

    const result = await db.run('DELETE FROM garments WHERE id = ?', [id]);
    if ((result.changes ?? 0) === 0) {
      return NextResponse.json({ error: 'Garment not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Garment deleted successfully' });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete garment' }, { status: 500 });
  }
}
