'use client';

import { useState, useEffect } from 'react';

export default function AdminContactPage() {
    const [settings, setSettings] = useState<any>({
        contact_email: '',
        contact_phone: '',
        contact_address: '',
        contact_google_map: '',
        contact_image: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchContactSettings();
    }, []);

    const fetchContactSettings = async () => {
        try {
            const res = await fetch('/web/api/admin/contact');
            const data = await res.json();
            setSettings(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (key: string, value: string) => {
        // Auto-extract src URL if user pastes full iframe tag
        if (key === 'contact_google_map' && value.includes('<iframe')) {
            const match = value.match(/src=["']([^"']+)["']/);
            if (match && match[1]) {
                value = match[1];
            }
        }
        setSettings((prev: any) => ({ ...prev, [key]: value }));
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            const res = await fetch('/web/api/admin/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                setMessage('Contact settings saved successfully!');
            } else {
                setMessage('Failed to save contact settings.');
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
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <header className="dashboard-header">
                <div>
                    <h1 className="page-title">Contact Page Settings</h1>
                    <p className="page-subtitle">Manage the content and layout of your contact page.</p>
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

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginTop: '2rem' }}>
                {/* Left Side: Contact Image */}
                <div className="settings-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <h3 style={{ marginBottom: '1rem', fontWeight: 600, color: 'var(--admin-primary)' }}>Left Section: Image</h3>
                    <div style={{ marginBottom: '1rem' }}>
                        {settings.contact_image ? (
                            <div style={{ position: 'relative' }}>
                                <img src={settings.contact_image} alt="Contact Preview" style={{ width: '100%', borderRadius: '8px', border: '1px solid #eee' }} />
                                <button
                                    onClick={() => handleChange('contact_image', '')}
                                    style={{ position: 'absolute', top: '10px', right: '10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}
                                >
                                    Remove
                                </button>
                            </div>
                        ) : (
                            <div style={{ height: '200px', border: '2px dashed #ccc', borderRadius: '8px', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', color: '#666' }}>
                                No Image Uploaded
                            </div>
                        )}
                    </div>
                    <label className="admin-btn" style={{ display: 'inline-block', padding: '0.75rem 1.5rem', cursor: 'pointer', textAlign: 'center' }}>
                        Upload Image
                        <input type="file" accept="image/*" onChange={(e) => handleUpload('contact_image', e)} style={{ display: 'none' }} />
                    </label>
                </div>

                {/* Right Side: Map and Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="settings-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ marginBottom: '1rem', fontWeight: 600, color: 'var(--admin-primary)' }}>Right Section: Google Map</h3>
                        <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Map Embed URL</label>
                        <textarea
                            value={settings.contact_google_map || ''}
                            onChange={(e) => handleChange('contact_google_map', e.target.value)}
                            className="form-control"
                            rows={3}
                            placeholder="Paste Google Maps iframe src URL here..."
                            style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                        />
                        {settings.contact_google_map && (
                            <div style={{ marginTop: '1rem' }}>
                                <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem' }}>Map Preview:</p>
                                <iframe
                                    src={settings.contact_google_map}
                                    width="100%"
                                    height="150"
                                    style={{ border: 0, borderRadius: '8px' }}
                                    allowFullScreen
                                    loading="lazy"
                                ></iframe>
                            </div>
                        )}
                    </div>

                    <div className="settings-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ marginBottom: '1rem', fontWeight: 600, color: 'var(--admin-primary)' }}>Contact Details</h3>

                        <div style={{ marginBottom: '1rem' }}>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.3rem', display: 'block' }}>Email</label>
                            <input
                                type="email"
                                value={settings.contact_email || ''}
                                onChange={(e) => handleChange('contact_email', e.target.value)}
                                className="form-control"
                                style={{ color: 'black', backgroundColor: 'white' }}
                            />
                        </div>

                        <div style={{ marginBottom: '1rem' }}>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.3rem', display: 'block' }}>Phone</label>
                            <input
                                type="text"
                                value={settings.contact_phone || ''}
                                onChange={(e) => handleChange('contact_phone', e.target.value)}
                                className="form-control"
                                style={{ color: 'black', backgroundColor: 'white' }}
                            />
                        </div>

                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.3rem', display: 'block' }}>Address</label>
                            <textarea
                                value={settings.contact_address || ''}
                                onChange={(e) => handleChange('contact_address', e.target.value)}
                                className="form-control"
                                rows={2}
                                style={{ color: 'black', backgroundColor: 'white' }}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .admin-btn { 
                    background: var(--admin-primary); 
                    color: white; 
                    border: none; 
                    border-radius: 6px; 
                    font-weight: 600;
                    transition: all 0.2s;
                }
                .admin-btn:hover {
                    opacity: 0.9;
                    transform: translateY(-1px);
                }
                .form-control {
                    padding: 0.75rem;
                    border: 1px solid var(--admin-border);
                    transition: border-color 0.2s;
                }
                .form-control:focus {
                    outline: none;
                    border-color: var(--admin-primary);
                }
            `}</style>
        </div>
    );
}
