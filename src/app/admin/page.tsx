import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function AdminDashboard() {
    const sessionCookie = cookies().get('admin_session');

    if (!sessionCookie) {
        redirect('/admin/login');
    }

    return (
        <div>
            <header className="dashboard-header" style={{ display: 'block' }}>
                <h1 className="page-title">Dashboard Overview</h1>
                <p className="page-subtitle">Welcome back to the D-CEM Control Panel.</p>
            </header>

            <div className="grid grid-3">
                <div className="card stat-card">
                    <h3>Site Settings</h3>
                    <p className="value">Global Config</p>
                    <a href="/admin/settings" style={{ marginTop: '1rem', display: 'inline-block', color: 'var(--admin-primary)', textDecoration: 'none' }}>Manage Settings &rarr;</a>
                </div>
                <div className="card stat-card">
                    <h3>Active Menus</h3>
                    <p className="value">5 Items</p>
                    <a href="/admin/menus" style={{ marginTop: '1rem', display: 'inline-block', color: 'var(--admin-primary)', textDecoration: 'none' }}>Edit Navbar &rarr;</a>
                </div>
                <div className="card stat-card">
                    <h3>Hero Slides</h3>
                    <p className="value">Visual Media</p>
                    <a href="/admin/hero" style={{ marginTop: '1rem', display: 'inline-block', color: 'var(--admin-primary)', textDecoration: 'none' }}>Manage Hero &rarr;</a>
                </div>
            </div>
        </div>
    );
}
