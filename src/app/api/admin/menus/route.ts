import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const menus = await query('SELECT * FROM navbar_menus ORDER BY sort_order ASC') as any[];
        return NextResponse.json(menus);
    } catch (error) {
        return NextResponse.json({ message: 'Error fetching menus' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { menus } = await request.json(); // Full list of menus for sync

        // This is a simple sync: delete all and re-insert or update
        // For simplicity in this demo, we'll implement update/insert logic
        for (const menu of menus) {
            if (menu.id && !menu.id.toString().startsWith('temp-')) {
                await query('UPDATE navbar_menus SET label = ?, href = ?, sort_order = ?, is_active = ? WHERE id = ?',
                    [menu.label, menu.href, menu.sort_order, menu.is_active ? 1 : 0, menu.id]);
            } else {
                await query('INSERT INTO navbar_menus (label, href, sort_order, is_active) VALUES (?, ?, ?, ?)',
                    [menu.label, menu.href, menu.sort_order, menu.is_active ? 1 : 0]);
            }
        }

        return NextResponse.json({ message: 'Menus updated successfully' });
    } catch (error) {
        return NextResponse.json({ message: 'Error updating menus' }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

    try {
        const { id } = await request.json();
        await query('DELETE FROM navbar_menus WHERE id = ?', [id]);
        return NextResponse.json({ message: 'Menu deleted' });
    } catch (error) {
        return NextResponse.json({ message: 'Error deleting menu' }, { status: 500 });
    }
}
