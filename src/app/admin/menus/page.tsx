'use client';

import { useState, useEffect } from 'react';

export default function MenusPage() {
    const [menus, setMenus] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchMenus();
    }, []);

    const fetchMenus = async () => {
        try {
            const res = await fetch('/web/api/admin/menus');
            const data = await res.json();
            setMenus(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = () => {
        const newMenu = {
            id: 'temp-' + Date.now(),
            label: 'New Menu',
            href: '/',
            sort_order: menus.length,
            is_active: 1
        };
        setMenus([...menus, newMenu]);
    };

    const handleChange = (id: any, field: string, value: any) => {
        setMenus(prev => prev.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    const handleDelete = async (id: any) => {
        if (!confirm('Are you sure you want to delete this menu?')) return;

        if (id.toString().startsWith('temp-')) {
            setMenus(menus.filter(m => m.id !== id));
            return;
        }

        try {
            const res = await fetch('/web/api/admin/menus', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id }),
            });
            if (res.ok) {
                setMenus(menus.filter(m => m.id !== id));
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            const res = await fetch('/web/api/admin/menus', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ menus }),
            });
            if (res.ok) {
                setMessage('Menus saved successfully!');
                fetchMenus(); // Refresh to get real IDs
            } else {
                setMessage('Failed to save menus.');
            }
        } catch (err) {
            setMessage('An error occurred.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8 text-black">Loading...</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <header className="dashboard-header">
                <div>
                    <h1 className="page-title">Navigation Menus</h1>
                    <p className="page-subtitle">Manage headers links and their order.</p>
                </div>
                <div className="btn-flex">
                    <button
                        onClick={handleAdd}
                        className="admin-btn-success"
                    >
                        + Add Menu
                    </button>
                    <button
                        onClick={handleSave}
                        disabled={saving}
                        className="admin-btn admin-btn-inline"
                    >
                        {saving ? 'Saving...' : 'Save All Changes'}
                    </button>
                </div>
            </header>

            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            <div className="menu-list">
                {menus.map((menu) => (
                    <div key={menu.id} className="menu-item">
                        <div style={{ color: '#9ca3af', cursor: 'grab' }}>☰</div>

                        <div className="menu-item-grid">
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '10px', color: '#6b7280' }}>Label</label>
                                <input
                                    type="text"
                                    value={menu.label}
                                    onChange={(e) => handleChange(menu.id, 'label', e.target.value)}
                                    className="form-control"
                                    style={{ color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)', padding: '0.5rem' }}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '10px', color: '#6b7280' }}>Link (Href)</label>
                                <input
                                    type="text"
                                    value={menu.href}
                                    onChange={(e) => handleChange(menu.id, 'href', e.target.value)}
                                    className="form-control"
                                    style={{ color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)', padding: '0.5rem' }}
                                />
                            </div>
                            <div className="form-group" style={{ marginBottom: 0 }}>
                                <label className="form-label" style={{ fontSize: '10px', color: '#6b7280' }}>Order</label>
                                <input
                                    type="number"
                                    value={menu.sort_order}
                                    onChange={(e) => handleChange(menu.id, 'sort_order', parseInt(e.target.value))}
                                    className="form-control"
                                    style={{ color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)', padding: '0.5rem' }}
                                />
                            </div>
                            <div className="checkbox-group" style={{ marginTop: '1.25rem' }}>
                                <input
                                    type="checkbox"
                                    checked={!!menu.is_active}
                                    onChange={(e) => handleChange(menu.id, 'is_active', e.target.checked ? 1 : 0)}
                                />
                                <span style={{ fontSize: '0.875rem' }}>Visible</span>
                            </div>
                        </div>

                        <button
                            onClick={() => handleDelete(menu.id)}
                            className="admin-btn-danger"
                            title="Delete Menu"
                        >
                            🗑️
                        </button>
                    </div>
                ))}
            </div>

            {menus.length === 0 && (
                <div style={{ textAlign: 'center', padding: '3rem', background: '#f9fafb', borderRadius: '1rem', border: '2px dashed #e5e7eb', color: '#6b7280' }}>
                    No menus found. Click "+ Add Menu" to start.
                </div>
            )}
        </div>
    );
}
