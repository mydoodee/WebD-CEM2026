import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const settings = await query('SELECT * FROM site_settings') as any[];
        return NextResponse.json(settings);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching settings' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const { settings } = await request.json(); // Array of { key, value }

        for (const item of settings) {
            await query('UPDATE site_settings SET value = ? WHERE `key` = ?', [item.value, item.key]);
        }

        return NextResponse.json({ message: 'Settings updated successfully' });
    } catch (error) {
        console.error('Update settings error:', error);
        return NextResponse.json({ message: 'Error updating settings' }, { status: 500 });
    }
}
