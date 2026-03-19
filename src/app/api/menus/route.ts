import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        const menus = await query('SELECT * FROM navbar_menus WHERE is_active = 1 ORDER BY sort_order ASC') as any[];
        return NextResponse.json(menus);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching menus' }, { status: 500 });
    }
}
