'use client';

import { useState, useEffect } from 'react';

export default function SettingsPage() {
    const [settings, setSettings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await fetch('/web/api/admin/settings');
            const data = await res.json();
            setSettings(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (key: string, value: string) => {
        setSettings(prev => prev.map(s => s.key === key ? { ...s, value } : s));
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            const res = await fetch('/web/api/admin/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings }),
            });
            if (res.ok) {
                setMessage('Settings saved successfully!');
            } else {
                setMessage('Failed to save settings.');
            }
        } catch (err) {
            setMessage('An error occurred.');
        } finally {
            setSaving(false);
        }
    };

    const handleUpload = async (key: string, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            const res = await fetch('/web/api/admin/upload', {
                method: 'POST',
                body: formData,
            });
            const data = await res.json();
            if (res.ok && data.url) {
                handleChange(key, data.url);
            } else {
                alert('Upload failed');
            }
        } catch (err) {
            alert('Error uploading');
        }
    };

    if (loading) return <div className="p-8 text-black">Loading...</div>;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <header className="dashboard-header">
                <div>
                    <h1 className="page-title">Site Settings</h1>
                    <p className="page-subtitle">Configure global website parameters.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="admin-btn admin-btn-inline"
                >
                    {saving ? 'Saving...' : 'Save Changes'}
                </button>
            </header>

            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            <div className="settings-list">
                {settings.map((setting) => (
                    <div key={setting.key} className="settings-item" style={{ marginBottom: '1.5rem', background: 'white', padding: '1rem', borderRadius: '8px', border: '1px solid #eee' }}>
                        <label className="form-label" style={{ color: 'var(--admin-text-main)', textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: '700', marginBottom: '0.5rem', display: 'block' }}>
                            {setting.key.replace(/_/g, ' ')}
                        </label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                value={setting.value || ''}
                                onChange={(e) => handleChange(setting.key, e.target.value)}
                                className="form-control"
                                style={{ flex: 1, color: 'black', backgroundColor: 'white', borderColor: 'var(--admin-border)' }}
                            />
                            {setting.key.includes('logo') || setting.key.includes('image') ? (
                                <label className="admin-btn" style={{ padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '0.75rem', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center' }}>
                                    Upload
                                    <input type="file" accept="image/*" onChange={(e) => handleUpload(setting.key, e)} style={{ display: 'none' }} />
                                </label>
                            ) : null}
                        </div>
                        {(setting.key.includes('logo') || setting.key.includes('image')) && setting.value && (
                            <div style={{ marginTop: '0.5rem' }}>
                                <img src={setting.value} alt="Preview" style={{ height: '40px', borderRadius: '4px', border: '1px solid #eee' }} />
                                <button
                                    onClick={() => handleChange(setting.key, '')}
                                    style={{ marginLeft: '1rem', fontSize: '0.75rem', color: '#ef4444', border: 'none', background: 'none', cursor: 'pointer' }}
                                >
                                    Remove
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
            <style jsx>{`
                .admin-btn { background: var(--admin-primary); color: white; border: none; border-radius: 4px; }
            `}</style>
        </div>
    );
}
