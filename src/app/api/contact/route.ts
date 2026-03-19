import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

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

        const settingsMap = settings.reduce((acc: any, curr: any) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        return NextResponse.json(settingsMap);
    } catch (error) {
        console.error('Fetch contact settings error:', error);
        return NextResponse.json({ message: 'Error fetching contact settings' }, { status: 500 });
    }
}
