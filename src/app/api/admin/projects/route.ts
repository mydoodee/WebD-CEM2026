import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function GET() {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const projects = await query('SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC');
        return NextResponse.json(projects);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching projects' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const body = await request.json();
        const { title, category, image_url, description } = body;

        await query(
            'INSERT INTO projects (title, category, image_url, description) VALUES (?, ?, ?, ?)',
            [title, category || 'General', image_url || '', description || '']
        );

        return NextResponse.json({ message: 'Project added successfully' });
    } catch (error) {
        console.error('Error adding project:', error);
        return NextResponse.json({ message: 'Error adding project' }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const body = await request.json();
        const { id, title, category, image_url, description } = body;

        await query(
            'UPDATE projects SET title = ?, category = ?, image_url = ?, description = ? WHERE id = ?',
            [title, category, image_url, description, id]
        );

        return NextResponse.json({ message: 'Project updated successfully' });
    } catch (error) {
        console.error('Error updating project:', error);
        return NextResponse.json({ message: 'Error updating project' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) return NextResponse.json({ message: 'ID required' }, { status: 400 });

        await query('DELETE FROM projects WHERE id = ?', [id]);

        return NextResponse.json({ message: 'Project deleted successfully' });
    } catch (error) {
        console.error('Error deleting project:', error);
        return NextResponse.json({ message: 'Error deleting project' }, { status: 500 });
    }
}
