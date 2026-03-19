import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function GET() {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const works = await query('SELECT * FROM bim_works ORDER BY created_at DESC');
        return NextResponse.json(works);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching works' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const body = await request.json();
        const { title, category, image_url, description } = body;

        await query(
            'INSERT INTO bim_works (title, category, image_url, description) VALUES (?, ?, ?, ?)',
            [title, category, image_url, description]
        );

        return NextResponse.json({ message: 'Work added successfully' });
    } catch (error) {
        console.error('Error adding work:', error);
        return NextResponse.json({ message: 'Error adding work' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const body = await request.json();
        const { id, title, category, image_url, description } = body;

        await query(
            'UPDATE bim_works SET title = ?, category = ?, image_url = ?, description = ? WHERE id = ?',
            [title, category, image_url, description, id]
        );

        return NextResponse.json({ message: 'Work updated successfully' });
    } catch (error) {
        console.error('Error updating work:', error);
        return NextResponse.json({ message: 'Error updating work' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) return NextResponse.json({ message: 'ID required' }, { status: 400 });

        await query('DELETE FROM bim_works WHERE id = ?', [id]);

        return NextResponse.json({ message: 'Work deleted successfully' });
    } catch (error) {
        console.error('Error deleting work:', error);
        return NextResponse.json({ message: 'Error deleting work' }, { status: 500 });
    }
}
