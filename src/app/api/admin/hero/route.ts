import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const hero = await query('SELECT * FROM hero_section WHERE id = 1') as any[];
        return NextResponse.json(hero[0] || {});
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching hero' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const body = await request.json();
        const {
            title = null,
            subtitle = null,
            image_url = null,
            image_urls = null,
            image_labels = null,
            image_links = null,
            image_link_status = '1;1;1;1'
        } = body;

        // Ensure record exists
        const hero = await query('SELECT id FROM hero_section WHERE id = 1') as any[];
        if (hero.length === 0) {
            await query('INSERT INTO hero_section (id, title, subtitle, image_url, image_urls, image_labels, image_links, image_link_status) VALUES (1, ?, ?, ?, ?, ?, ?, ?)',
                [title, subtitle, image_url, image_urls, image_labels, image_links, image_link_status]);
        } else {
            await query('UPDATE hero_section SET title = ?, subtitle = ?, image_url = ?, image_urls = ?, image_labels = ?, image_links = ?, image_link_status = ? WHERE id = 1',
                [title, subtitle, image_url, image_urls, image_labels, image_links, image_link_status]);
        }

        return NextResponse.json({ message: 'Hero section updated successfully' });
    } catch (error) {
        console.error('Hero update error:', error);
        return NextResponse.json({ message: 'Error updating hero' }, { status: 500 });
    }
}
