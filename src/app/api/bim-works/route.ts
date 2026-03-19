import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const works = await query('SELECT * FROM bim_works ORDER BY created_at DESC');
        return NextResponse.json(works);
    } catch (error) {
        console.error('Error fetching bim works:', error);
        return NextResponse.json({ message: 'Error fetching works' }, { status: 500 });
    }
}
