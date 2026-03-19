import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const pages = await query('SELECT * FROM custom_pages ORDER BY created_at DESC') as any[];
        return NextResponse.json(pages);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching pages' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const body = await request.json();
        const { id, title, slug, content, is_published } = body;

        if (id) {
            await query('UPDATE custom_pages SET title = ?, slug = ?, content = ?, is_published = ? WHERE id = ?',
                [title, slug, content, is_published ? 1 : 0, id]);
            return NextResponse.json({ message: 'Page updated successfully' });
        } else {
            await query('INSERT INTO custom_pages (title, slug, content, is_published) VALUES (?, ?, ?, ?)',
                [title, slug, content, is_published ? 1 : 0]);
            return NextResponse.json({ message: 'Page created successfully' });
        }
    } catch (error) {
        console.error('Page save error:', error);
        return NextResponse.json({ message: 'Error saving page' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { id } = await request.json();
        await query('DELETE FROM custom_pages WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Page deleted' });
    } catch (error) {
        return NextResponse.json({ message: 'Error deleting page' }, { status: 500 });
    }
}
