'use client';

import { useState, useEffect } from 'react';

export default function AdminProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');
    
    // Form state
    const [editId, setEditId] = useState<number | null>(null);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Architecture',
        image_url: '',
        description: ''
    });

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const res = await fetch('/web/api/admin/projects');
            const data = await res.json();
            setProjects(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formDataUpload = new FormData();
        formDataUpload.append('file', file);

        try {
            const res = await fetch('/web/api/admin/upload', {
                method: 'POST',
                body: formDataUpload,
            });
            const data = await res.json();
            if (res.ok && data.url) {
                setFormData({ ...formData, image_url: data.url });
            } else {
                alert('Upload failed');
            }
        } catch (err) {
            alert('An error occurred during upload.');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        setMessage('');

        const method = editId ? 'PUT' : 'POST';
        const payload = editId ? { ...formData, id: editId } : formData;

        try {
            const res = await fetch('/web/api/admin/projects', {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (res.ok) {
                setMessage(editId ? 'Project updated successfully!' : 'Project added successfully!');
                setEditId(null);
                setFormData({ title: '', category: 'Architecture', image_url: '', description: '' });
                fetchProjects();
            } else {
                setMessage('Failed to save.');
            }
        } catch (err) {
            setMessage('An error occurred.');
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (project: any) => {
        setEditId(project.id);
        setFormData({
            title: project.title,
            category: project.category,
            image_url: project.image_url || '',
            description: project.description || ''
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id: number) => {
        if (!confirm('Are you sure you want to delete this project?')) return;

        try {
            const res = await fetch(`/web/api/admin/projects?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                fetchProjects();
            } else {
                alert('Failed to delete');
            }
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <div className="p-8 text-black">Loading...</div>;

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto', color: 'black' }}>
            <header className="dashboard-header">
                <div>
                    <h1 className="page-title">Project Reference</h1>
                    <p className="page-subtitle">Manage project portfolio items displayed on the &quot;Project Reference&quot; page.</p>
                </div>
            </header>

            {message && (
                <div className={`alert ${message.includes('success') ? 'alert-success' : 'alert-error'}`}>
                    {message}
                </div>
            )}

            <div className="card stat-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
                <h3 className="section-title">{editId ? 'Edit Project' : 'Add New Project'}</h3>
                <form onSubmit={handleSubmit} className="grid grid-2" style={{ gap: '1.5rem' }}>
                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label className="form-label">Project Title</label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            className="form-control"
                            placeholder="e.g. Suvarnabhumi Airport Maintenance Hangar"
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Category</label>
                        <select
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="form-control"
                        >
                            <option value="Architecture">Architecture</option>
                            <option value="Structure">Structure</option>
                            <option value="MEP">MEP</option>
                            <option value="Interior">Interior</option>
                            <option value="BIM">BIM</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label className="form-label">Image (Upload or URL)</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <input
                                type="text"
                                value={formData.image_url}
                                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                className="form-control"
                                placeholder="https://..."
                                style={{ flex: 1 }}
                            />
                            <label className="admin-btn" style={{ padding: '0.5rem 1rem', cursor: 'pointer', fontSize: '0.75rem', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center' }}>
                                Upload
                                <input type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
                            </label>
                        </div>
                    </div>

                    <div className="form-group" style={{ gridColumn: 'span 2' }}>
                        <label className="form-label">Description (Optional)</label>
                        <textarea
                            rows={3}
                            value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            className="form-control"
                            placeholder="Brief project details..."
                        />
                    </div>

                    <div style={{ gridColumn: 'span 2', display: 'flex', gap: '1rem' }}>
                        <button type="submit" disabled={saving} className="admin-btn" style={{ padding: '0.75rem 2rem' }}>
                            {saving ? 'Saving...' : (editId ? 'Update Project' : 'Add Project')}
                        </button>
                        {editId && (
                            <button type="button" onClick={() => { setEditId(null); setFormData({ title: '', category: 'Architecture', image_url: '', description: '' }); }} className="admin-btn" style={{ background: '#6b7280', padding: '0.75rem 2rem' }}>
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            <h3 className="section-title">Existing Projects ({projects.length})</h3>
            <div className="grid grid-2" style={{ gap: '1.5rem' }}>
                {projects.map((project) => (
                    <div key={project.id} className="card stat-card" style={{ padding: '1rem', display: 'flex', gap: '1rem' }}>
                        <div style={{ width: '100px', height: '100px', background: '#eee', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                            {project.image_url ? (
                                <img src={project.image_url} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#999' }}>No Image</div>
                            )}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontSize: '0.7rem', color: 'var(--admin-primary)', fontWeight: 'bold', textTransform: 'uppercase' }}>{project.category}</div>
                            <h4 style={{ margin: '0.2rem 0', fontWeight: 'bold' }}>{project.title}</h4>
                            <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '0.5rem', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{project.description}</p>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <button onClick={() => handleEdit(project)} style={{ fontSize: '0.75rem', color: 'blue', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Edit</button>
                                <button onClick={() => handleDelete(project.id)} style={{ fontSize: '0.75rem', color: 'red', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
                {projects.length === 0 && (
                    <div style={{ gridColumn: 'span 2', textAlign: 'center', padding: '3rem', color: '#999' }}>
                        No projects yet. Add your first project above.
                    </div>
                )}
            </div>

            <style jsx>{`
                .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
                @media (max-width: 768px) { .grid-2 { grid-template-columns: 1fr; } }
                .form-group { margin-bottom: 1rem; }
                .form-label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #4b5563; }
                .form-control { width: 100%; padding: 0.75rem; border: 1px solid #d1d5db; border-radius: 0.375rem; color: black; background: white; }
                .admin-btn { background: var(--admin-primary); color: white; border: none; border-radius: 0.375rem; transition: opacity 0.2s; font-weight: 600; }
                .admin-btn:hover { opacity: 0.9; }
                .alert { padding: 1rem; border-radius: 0.375rem; margin-bottom: 1rem; font-weight: 600; }
                .alert-success { background: #d1fae5; color: #065f46; border: 1px solid #34d399; }
                .alert-error { background: #fee2e2; color: #991b1b; border: 1px solid #f87171; }
            `}</style>
        </div>
    );
}
