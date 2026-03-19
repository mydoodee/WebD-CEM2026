'use client';

import { useState, useEffect } from 'react';

export default function HeroPage() {
    const [hero, setHero] = useState<any>({
        title: '',
        subtitle: '',
        image_url: '',
        image_urls: '',
        image_labels: '',
        image_links: '',
        image_link_status: ''
    });
    const [panels, setPanels] = useState<any[]>([
        { url: '', label: '', link: '', linkActive: true },
        { url: '', label: '', link: '', linkActive: true },
        { url: '', label: '', link: '', linkActive: true },
        { url: '', label: '', link: '', linkActive: true }
    ]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchHero();
    }, []);

    const fetchHero = async () => {
        try {
            const res = await fetch('/web/api/admin/hero');
            const data = await res.json();
            setHero(data);

            // Parse panels
            const urls = (data.image_urls || '').split(';');
            const labels = (data.image_labels || '').split(';');
            const links = (data.image_links || '').split(';');
            const status = (data.image_link_status || '1;1;1;1').split(';');

            const newPanels = [0, 1, 2, 3].map(i => ({
                url: urls[i] || '',
                label: labels[i] || '',
                link: links[i] || '',
                linkActive: status[i] !== '0'
            }));
            setPanels(newPanels);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handlePanelChange = (index: number, field: string, value: any) => {
        const newPanels = [...panels];
        newPanels[index] = { ...newPanels[index], [field]: value };
        setPanels(newPanels);
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');

        // Merge panels back to strings
        const updatedHero = {
            ...hero,
            image_urls: panels.map(p => p.url).join(';'),
            image_labels: panels.map(p => p.label).join(';'),
            image_links: panels.map(p => p.link).join(';'),
            image_link_status: panels.map(p => p.linkActive ? '1' : '0').join(';')
        };

        try {
            const res = await fetch('/web/api/admin/hero', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedHero),
            });
            if (res.ok) {
                setMessage('Hero section updated successfully!');
            } else {
                setMessage('Failed to update hero.');
            }
        } catch (err) {
            setMessage('An error occurred.');
        } finally {
            setSaving(false);
        }
    };

    const handleUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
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
                handlePanelChange(index, 'url', data.url);
            } else {
                alert('Upload failed: ' + (data.message || 'Unknown error'));
            }
        } catch (err) {
            alert('An error occurred during upload.');
        }
    };

    if (loading) return <div className="p-8 text-black">Loading...</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <header className="dashboard-header">
                <div>
                    <h1 className="page-title">Hero Section</h1>
                    <p className="page-subtitle">Manage the main intro section and slider.</p>
                </div>
                <button
                    onClick={handleSave}
                    disabled={saving}
                    className="admin-btn admin-btn-inline"
                >
                    {saving ? 'Saving...' : 'Save Hero Settings'}
                </button>
            </header>

            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            <div className="card stat-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
                <h3 className="section-title">Global Hero Text</h3>
                <div className="grid grid-2" style={{ gap: '1.5rem' }}>
                    <div className="form-group">
                        <label className="form-label">Main Title</label>
                        <input
                            type="text"
                            value={hero.title || ''}
                            onChange={(e) => setHero({ ...hero, title: e.target.value })}
                            className="form-control"
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Subtitle</label>
                        <input
                            type="text"
                            value={hero.subtitle || ''}
                            onChange={(e) => setHero({ ...hero, subtitle: e.target.value })}
                            className="form-control"
                        />
                    </div>
                </div>
            </div>

            <h3 className="section-title" style={{ marginBottom: '1rem' }}>Hero Panels (4 Slots)</h3>
            <div className="grid grid-2" style={{ gap: '1.5rem' }}>
                {panels.map((panel, idx) => (
                    <div key={idx} className="card stat-card" style={{ padding: '1rem', borderLeft: '4px solid var(--admin-primary)' }}>
                        <h4 style={{ marginBottom: '1rem', fontWeight: 'bold' }}>Panel #{idx + 1}</h4>

                        <div className="form-group">
                            <label className="form-label" style={{ fontSize: '0.75rem' }}>Image (Upload or URL)</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    value={panel.url}
                                    onChange={(e) => handlePanelChange(idx, 'url', e.target.value)}
                                    className="form-control"
                                    placeholder="https://..."
                                    style={{ flex: 1 }}
                                />
                                <label className="admin-btn" style={{ padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '0.75rem', whiteSpace: 'nowrap' }}>
                                    Upload
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleUpload(idx, e)}
                                        style={{ display: 'none' }}
                                    />
                                </label>
                            </div>
                            {panel.url && (
                                <div style={{ marginTop: '0.5rem' }}>
                                    <img src={panel.url} alt="Preview" style={{ height: '60px', borderRadius: '4px', border: '1px solid #eee' }} />
                                </div>
                            )}
                        </div>

                        <div className="form-group">
                            <label className="form-label" style={{ fontSize: '0.75rem' }}>Label</label>
                            <input
                                type="text"
                                value={panel.label}
                                onChange={(e) => handlePanelChange(idx, 'label', e.target.value)}
                                className="form-control"
                                placeholder="ARCHITECT"
                            />
                        </div>
                        <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                            <input
                                type="checkbox"
                                checked={panel.linkActive}
                                onChange={(e) => handlePanelChange(idx, 'linkActive', e.target.checked)}
                                id={`link-active-${idx}`}
                                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
                            />
                            <label htmlFor={`link-active-${idx}`} className="form-label" style={{ margin: 0, cursor: 'pointer', fontSize: '0.85rem' }}>
                                เปิด/ปิด Link (Enable Link)
                            </label>
                        </div>
                        <div className="form-group">
                            <label className="form-label" style={{ fontSize: '0.75rem' }}>Link</label>
                            <input
                                type="text"
                                value={panel.link}
                                onChange={(e) => handlePanelChange(idx, 'link', e.target.value)}
                                className="form-control"
                                placeholder="/service"
                                disabled={!panel.linkActive}
                                style={{ opacity: panel.linkActive ? 1 : 0.6 }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <style jsx>{`
                .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
                @media (max-width: 768px) { .grid-2 { grid-template-columns: 1fr; } }
                .form-group { margin-bottom: 1rem; }
                .form-label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #4b5563; }
                .form-control { width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.375rem; color: black; background: white; }
                .admin-btn { background: var(--admin-primary); color: white; border: none; border-radius: 0.375rem; transition: opacity 0.2s; }
                .admin-btn:hover { opacity: 0.9; }
            `}</style>
        </div>
    );
}
