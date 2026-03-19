import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const bimKeys = [
            'bim_show_intro', 'bim_show_grid',
            'bim_intro_p1', 'bim_intro_p2',
            'bim_benefit_1', 'bim_benefit_2', 'bim_benefit_3', 'bim_benefit_4', 'bim_benefit_5',
            'bim_service_1_title', 'bim_service_1_desc', 'bim_service_1_icon',
            'bim_service_2_title', 'bim_service_2_desc', 'bim_service_2_icon',
            'bim_service_3_title', 'bim_service_3_desc', 'bim_service_3_icon',
            'bim_service_4_title', 'bim_service_4_desc', 'bim_service_4_icon',
            'bim_service_5_title', 'bim_service_5_desc', 'bim_service_5_icon',
            'bim_service_6_title', 'bim_service_6_desc', 'bim_service_6_icon',
        ];
        const placeholders = bimKeys.map(() => '?').join(', ');
        const settings = await query(
            `SELECT \`key\`, \`value\` FROM site_settings WHERE \`key\` IN (${placeholders})`,
            bimKeys
        ) as any[];

        const settingsMap = settings.reduce((acc, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        return NextResponse.json(settingsMap);
    } catch (error) {
        console.error('Fetch bim settings error:', error);
        return NextResponse.json({ message: 'Error fetching bim settings' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    const sessionCookie = cookies().get('admin_session');
    if (!sessionCookie) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const settings = await request.json();

        for (const [key, value] of Object.entries(settings)) {
            await query(
                'INSERT INTO site_settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)',
                [key, value]
            );
        }

        return NextResponse.json({ message: 'BIM settings updated successfully' });
    } catch (error) {
        console.error('Update bim settings error:', error);
        return NextResponse.json({ message: 'Error updating bim settings' }, { status: 500 });
    }
}
