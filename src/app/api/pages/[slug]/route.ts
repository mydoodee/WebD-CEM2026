import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: { slug: string } }
) {
    const slug = params.slug;
    try {
        const pages = await query('SELECT * FROM custom_pages WHERE slug = ? AND is_published = 1', [slug]) as any[];
        if (pages.length === 0) {
            return NextResponse.json({ message: 'Page not found' }, { status: 404 });
        }
        return NextResponse.json(pages[0]);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching page' }, { status: 500 });
    }
}
