'use client';

import { useState, useEffect } from 'react';

export default function PagesPage() {
    const [pages, setPages] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingPage, setEditingPage] = useState<any>(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchPages();
    }, []);

    const fetchPages = async () => {
        try {
            const res = await fetch('/web/api/admin/pages');
            const data = await res.json();
            setPages(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (page: any) => {
        setEditingPage({ ...page });
    };

    const handleCreateNew = () => {
        setEditingPage({ title: '', slug: '', content: '', is_published: 0 });
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        try {
            const res = await fetch('/web/api/admin/pages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editingPage),
            });
            if (res.ok) {
                setMessage('Page saved successfully!');
                setEditingPage(null);
                fetchPages();
            } else {
                setMessage('Failed to save page.');
            }
        } catch (err) {
            setMessage('Error occurred.');
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this page?')) return;
        try {
            const res = await fetch('/web/api/admin/pages', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            });
            if (res.ok) {
                fetchPages();
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="p-8 text-black">Loading...</div>;

    return (
        <div>
            <header className="dashboard-header">
                <div>
                    <h1 className="page-title">Custom Pages</h1>
                    <p className="page-subtitle">Create and manage dynamic pages for the site.</p>
                </div>
                {!editingPage && (
                    <button
                        onClick={handleCreateNew}
                        className="admin-btn admin-btn-inline"
                    >
                        + Create New Page
                    </button>
                )}
            </header>

            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            {editingPage ? (
                <div className="card stat-card" style={{ padding: '2rem' }}>
                    <h2 className="section-title">{editingPage.id ? 'Edit Page' : 'New Page'}</h2>
                    <form onSubmit={handleSave} className="hero-grid">
                        <div className="grid grid-3" style={{ gap: '1rem' }}>
                            <div className="form-group">
                                <label className="form-label" style={{ color: '#4b5563' }}>Page Title</label>
                                <input
                                    type="text"
                                    value={editingPage.title}
                                    onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                                    className="form-control"
                                    style={{ color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)' }}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label" style={{ color: '#4b5563' }}>Slug (URL Part)</label>
                                <input
                                    type="text"
                                    value={editingPage.slug}
                                    onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value })}
                                    className="form-control"
                                    style={{ color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)' }}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ color: '#4b5563' }}>Content (Markdown/HTML supported)</label>
                            <textarea
                                value={editingPage.content}
                                onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                                rows={10}
                                className="form-control form-textarea"
                                style={{ color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)', fontFamily: 'monospace' }}
                            />
                        </div>

                        <div className="checkbox-group">
                            <input
                                type="checkbox"
                                checked={!!editingPage.is_published}
                                onChange={(e) => setEditingPage({ ...editingPage, is_published: e.target.checked ? 1 : 0 })}
                            />
                            <span style={{ fontSize: '0.875rem', fontWeight: '500' }}>Published</span>
                        </div>

                        <div className="btn-flex">
                            <button
                                type="submit"
                                className="admin-btn admin-btn-inline"
                            >
                                Save Page
                            </button>
                            <button
                                type="button"
                                onClick={() => setEditingPage(null)}
                                className="admin-btn-secondary"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            ) : (
                <div className="card" style={{ overflow: 'hidden' }}>
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Slug</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pages.map((page) => (
                                <tr key={page.id}>
                                    <td style={{ fontWeight: '500' }}>{page.title}</td>
                                    <td style={{ fontFamily: 'monospace', color: '#6b7280' }}>{page.slug}</td>
                                    <td>
                                        <span className={`status-badge ${page.is_published ? 'status-published' : 'status-draft'}`}>
                                            {page.is_published ? 'PUBLISHED' : 'DRAFT'}
                                        </span>
                                    </td>
                                    <td>
                                        <button onClick={() => handleEdit(page)} style={{ color: 'var(--admin-primary)', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold', marginRight: '1rem' }}>Edit</button>
                                        <button onClick={() => handleDelete(page.id)} style={{ color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {pages.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                            No pages found.
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
