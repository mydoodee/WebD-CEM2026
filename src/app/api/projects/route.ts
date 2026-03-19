import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const projects = await query(
            'SELECT * FROM projects WHERE is_active = 1 ORDER BY sort_order ASC, created_at DESC'
        );
        return NextResponse.json(projects);
    } catch (error) {
        console.error('Error fetching projects:', error);
        return NextResponse.json({ message: 'Error fetching projects' }, { status: 500 });
    }
}
