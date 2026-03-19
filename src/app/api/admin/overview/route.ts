import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET() {
    try {
        const overviewKeys = [
            'overview_about_p1',
            'overview_about_p2',
            'overview_vision',
            'overview_mission',
            // Toggles
            'overview_show_about',
            'overview_show_stats',
            'overview_show_why',
            // Stats
            'overview_stat_1_num', 'overview_stat_1_label', 'overview_stat_1_suffix',
            'overview_stat_2_num', 'overview_stat_2_label', 'overview_stat_2_suffix',
            'overview_stat_3_num', 'overview_stat_3_label', 'overview_stat_3_suffix',
            'overview_stat_4_num', 'overview_stat_4_label', 'overview_stat_4_suffix',
            // why Choose Us
            'overview_why_1_title', 'overview_why_1_desc', 'overview_why_1_icon',
            'overview_why_2_title', 'overview_why_2_desc', 'overview_why_2_icon',
            'overview_why_3_title', 'overview_why_3_desc', 'overview_why_3_icon',
            'overview_why_4_title', 'overview_why_4_desc', 'overview_why_4_icon',
            // Icons for Vision/Mission
            'overview_vision_icon', 'overview_mission_icon',
        ];
        const placeholders = overviewKeys.map(() => '?').join(', ');
        const settings = await query(
            `SELECT \`key\`, \`value\` FROM site_settings WHERE \`key\` IN (${placeholders})`,
            overviewKeys
        ) as any[];

        const settingsMap = settings.reduce((acc, curr) => {
            acc[curr.key] = curr.value;
            return acc;
        }, {});

        return NextResponse.json(settingsMap);
    } catch (error) {
        console.error('Fetch overview settings error:', error);
        return NextResponse.json({ message: 'Error fetching overview settings' }, { status: 500 });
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

        return NextResponse.json({ message: 'Overview settings updated successfully' });
    } catch (error) {
        console.error('Update overview settings error:', error);
        return NextResponse.json({ message: 'Error updating overview settings' }, { status: 500 });
    }
}
