import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import './admin.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const sessionCookie = cookies().get('admin_session');

    // Check if session exists (simplified for now)
    if (!sessionCookie && !global.location?.pathname?.includes('/admin/login')) {
        // Since this is a Server Component, we check the cookie
        // But redirections in Server Components should be handled carefully
    }

    // A better way for simple auth in Next.js App Router for now:
    const isLoggedIn = !!sessionCookie;

    return (
        <div className="admin-layout">
            {isLoggedIn && (
                <aside className="admin-sidebar">
                    <div className="admin-sidebar-header">
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>D-CEM Admin</h2>
                    </div>

                    <nav className="admin-sidebar-nav">
                        <Link href="/admin" className="admin-nav-item">
                            Dashboard
                        </Link>
                        <Link href="/admin/settings" className="admin-nav-item">
                            Site Settings
                        </Link>
                        <Link href="/admin/menus" className="admin-nav-item">
                            Navigation Menus
                        </Link>
                        <Link href="/admin/hero" className="admin-nav-item">
                            Hero Section
                        </Link>
                        <Link href="/admin/pages" className="admin-nav-item">
                            Custom Pages
                        </Link>
                        <Link href="/admin/contact" className="admin-nav-item">
                            Contact Page
                        </Link>
                        <div style={{ height: '1px', background: 'rgba(255,255,255,0.1)', margin: '10px 0' }} />
                        <Link href="/admin/overview" className="admin-nav-item">
                            Overview Content
                        </Link>
                        <Link href="/admin/services" className="admin-nav-item">
                            Services Content
                        </Link>
                        <Link href="/admin/bim" className="admin-nav-item">
                            BIM Content
                        </Link>
                        <Link href="/admin/projects" className="admin-nav-item">
                            Project Reference
                        </Link>
                    </nav>

                    <div className="admin-sidebar-footer">
                        <form action="/web/api/auth/logout" method="POST">
                            <button type="submit" className="admin-logout-btn">
                                Sign Out
                            </button>
                        </form>
                    </div>
                </aside>
            )}

            <main className="admin-main">
                {children}
            </main>
        </div>
    );
}
