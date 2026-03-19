import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const hero = await query('SELECT * FROM hero_section WHERE id = 1') as any[];
        return NextResponse.json(hero[0] || {});
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching hero' }, { status: 500 });
    }
}
