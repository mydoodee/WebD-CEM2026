import { NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET() {
    try {
        const serviceKeys = [
            'services_show_grid', 'services_show_process',
            'service_1_title', 'service_1_desc', 'service_1_icon',
            'service_2_title', 'service_2_desc', 'service_2_icon',
            'service_3_title', 'service_3_desc', 'service_3_icon',
            'service_4_title', 'service_4_desc', 'service_4_icon',
            'service_5_title', 'service_5_desc', 'service_5_icon',
            'service_6_title', 'service_6_desc', 'service_6_icon',
        ];
        const placeholders = serviceKeys.map(() => '?').join(', ');
        const settings = await query(
            `SELECT \`key\`, \`value\` FROM site_settings WHERE \`key\` IN (${placeholders})`,
            serviceKeys
        ) as any[];

        const settingsMap = settings.reduce((acc, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        return NextResponse.json(settingsMap);
    } catch (error) {
        console.error('Fetch public services settings error:', error);
        return NextResponse.json({ message: 'Error fetching services settings' }, { status: 500 });
    }
}
