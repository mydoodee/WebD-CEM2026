import { NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { cookies } from 'next/headers';

export async function POST(request: Request) {
    try {
        const { username, password } = await request.json();

        if (!username || !password) {
            return NextResponse.json({ message: 'Username and password are required' }, { status: 400 });
        }

        const admins = await query('SELECT * FROM admins WHERE username = ? AND password = ?', [username, password]) as any[];

        if (admins.length === 0) {
            return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        }

        const admin = admins[0];

        // Simple cookie-based session for now
        const response = NextResponse.json({
            message: 'Login successful',
            user: { id: admin.id, username: admin.username, name: admin.name }
        });

        // Set a cookie (in production, use JWT and secure/httponly flags)
        cookies().set('admin_session', JSON.stringify({ id: admin.id, username: admin.username }), {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 24, // 1 day
            path: '/',
        });

        return response;
    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
