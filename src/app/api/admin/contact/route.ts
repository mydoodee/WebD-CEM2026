import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const contactKeys = [
            'contact_email',
            'contact_phone',
            'contact_address',
            'contact_google_map',
            'contact_image'
        ];
        const placeholders = contactKeys.map(() => '?').join(', ');
        const settings = await query(
            `SELECT \`key\`, \`value\` FROM site_settings WHERE \`key\` IN (${placeholders})`,
            contactKeys
        ) as any[];

        const settingsMap = settings.reduce((acc, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        return NextResponse.json(settingsMap);
    } catch (error) {
        console.error('Fetch contact settings error:', error);
        return NextResponse.json({ message: 'Error fetching contact settings' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const settings = await request.json(); // Object like { contact_email: '...', ... }

        for (const [key, value] of Object.entries(settings)) {
            await query(
                'INSERT INTO site_settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)',
                [key, value]
            );
        }

        return NextResponse.json({ message: 'Contact settings updated successfully' });
    } catch (error) {
        console.error('Update contact settings error:', error);
        return NextResponse.json({ message: 'Error updating contact settings' }, { status: 500 });
    }
}
