import { NextRequest, NextResponse } from 'next/server';
import { getDBConnection, initDB } from '@/lib/db';

const VALID_SLOTS = ['shirt', 'pant', 'outfit'];

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, { params }: RouteContext) {
  try {
    await initDB();

    const db = await getDBConnection();
    const { id } = await params;

    const garment = await db.get(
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

    if (!garment) {
      return NextResponse.json(
        { error: 'Garment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(garment);
  } catch (error) {
    console.error('[GET /api/unity/garments/[id]]', error);

    return NextResponse.json(
      { error: 'Failed to retrieve garment' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  try {
    await initDB();

    const db = await getDBConnection();
    const { id } = await params;
    const body = await request.json();

    const fields: string[] = [];
    const values: unknown[] = [];

    if (body.name !== undefined) {
      fields.push('name = ?');
      values.push(body.name);
    }

    if (body.slot !== undefined || body.category !== undefined) {
      const nextSlot = body.slot || body.category;

      if (!VALID_SLOTS.includes(nextSlot)) {
        return NextResponse.json(
          { error: 'slot must be one of: shirt, pant, outfit' },
          { status: 400 }
        );
      }

      fields.push('slot = ?');
      values.push(nextSlot);

      fields.push('category = ?');
      values.push(nextSlot);
    }

    if (body.unityItemId !== undefined) {
      fields.push('unityItemId = ?');
      values.push(body.unityItemId);
    }

    if (body.thumbnailUrl !== undefined) {
      fields.push('thumbnailUrl = ?');
      values.push(body.thumbnailUrl);
    }

    if (body.description !== undefined) {
      fields.push('description = ?');
      values.push(body.description);
    }

    if (body.color !== undefined) {
      fields.push('color = ?');
      values.push(body.color);
    }

    if (body.isActive !== undefined) {
      fields.push('isActive = ?');
      values.push(body.isActive ? 1 : 0);
    }

    if (fields.length === 0) {
      return NextResponse.json(
        { error: 'No fields to update' },
        { status: 400 }
      );
    }

    values.push(id);

    const result = await db.run(
      `UPDATE garments SET ${fields.join(', ')} WHERE id = ?`,
      values
    );

    if ((result.changes ?? 0) === 0) {
      return NextResponse.json(
        { error: 'Garment not found or no changes made' },
        { status: 404 }
      );
    }

    const updatedGarment = await db.get(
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

    return NextResponse.json(updatedGarment);
  } catch (error) {
    console.error('[PUT /api/unity/garments/[id]]', error);

    return NextResponse.json(
      { error: 'Failed to update garment' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    await initDB();

    const db = await getDBConnection();
    const { id } = await params;

    const result = await db.run('DELETE FROM garments WHERE id = ?', [id]);

    if ((result.changes ?? 0) === 0) {
      return NextResponse.json(
        { error: 'Garment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: 'Garment deleted successfully',
    });
  } catch (error) {
    console.error('[DELETE /api/unity/garments/[id]]', error);

    return NextResponse.json(
      { error: 'Failed to delete garment' },
      { status: 500 }
    );
  }
}