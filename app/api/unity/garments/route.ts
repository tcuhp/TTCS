import { NextRequest, NextResponse } from 'next/server';
import { getDBConnection, initDB } from '@/lib/db';

const VALID_SLOTS = ['shirt', 'pant', 'outfit'];

export async function GET(request: NextRequest) {
  try {
    await initDB();

    const db = await getDBConnection();
    const { searchParams } = new URL(request.url);

    const slot = searchParams.get('slot');
    const category = searchParams.get('category');
    const includeInactive = searchParams.get('includeInactive') === 'true';

    const where: string[] = [];
    const values: string[] = [];

    if (!includeInactive) {
      where.push('isActive = 1');
    }

    if (slot) {
      where.push('slot = ?');
      values.push(slot);
    } else if (category) {
      where.push('category = ?');
      values.push(category);
    }

    const whereSql = where.length > 0 ? `WHERE ${where.join(' AND ')}` : '';

    const garments = await db.all(
      `
      SELECT
        id,
        name,
        category,
        slot,
        unityItemId,
        thumbnailUrl,
        description,
        color,
        isActive
      FROM garments
      ${whereSql}
      ORDER BY
        CASE slot
          WHEN 'outfit' THEN 1
          WHEN 'shirt' THEN 2
          WHEN 'pant' THEN 3
          ELSE 4
        END,
        id ASC
      `,
      values
    );

    return NextResponse.json({
      garments,
      total: garments.length,
    });
  } catch (error) {
    console.error('[GET /api/unity/garments]', error);

    return NextResponse.json(
      { error: 'Failed to retrieve garments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await initDB();

    const db = await getDBConnection();

    const {
      id,
      name,
      category,
      slot,
      unityItemId,
      thumbnailUrl,
      description,
      color,
      isActive,
    } = await request.json();

    const finalSlot = slot || category;

    if (!id || !name || !finalSlot || !unityItemId || !thumbnailUrl) {
      return NextResponse.json(
        {
          error:
            'id, name, slot/category, unityItemId, and thumbnailUrl are required',
        },
        { status: 400 }
      );
    }

    if (!VALID_SLOTS.includes(finalSlot)) {
      return NextResponse.json(
        { error: 'slot must be one of: shirt, pant, outfit' },
        { status: 400 }
      );
    }

    await db.run(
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
      `,
      [
        id,
        name,
        finalSlot,
        finalSlot,
        unityItemId,
        thumbnailUrl,
        description || '',
        color || '#6366f1',
        isActive === 0 ? 0 : 1,
      ]
    );

    const newGarment = await db.get(
      `
      SELECT
        id,
        name,
        category,
        slot,
        unityItemId,
        thumbnailUrl,
        description,
        color,
        isActive
      FROM garments
      WHERE id = ?
      `,
      [id]
    );

    return NextResponse.json(newGarment, { status: 201 });
  } catch (error) {
    console.error('[POST /api/unity/garments]', error);

    return NextResponse.json(
      { error: 'Failed to create garment' },
      { status: 500 }
    );
  }
}