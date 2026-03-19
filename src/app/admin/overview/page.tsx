'use client';

import { useState, useEffect } from 'react';

export default function AdminOverviewPage() {
    const [settings, setSettings] = useState<any>({
        overview_about_p1: '',
        overview_about_p2: '',
        overview_vision: '',
        overview_mission: '',
        // Toggles
        overview_show_about: 'true',
        overview_show_stats: 'true',
        overview_show_why: 'true',
        // Stats
        overview_stat_1_num: '', overview_stat_1_label: '', overview_stat_1_suffix: '',
        overview_stat_2_num: '', overview_stat_2_label: '', overview_stat_2_suffix: '',
        overview_stat_3_num: '', overview_stat_3_label: '', overview_stat_3_suffix: '',
        overview_stat_4_num: '', overview_stat_4_label: '', overview_stat_4_suffix: '',
        // Why Choose Us
        overview_why_1_title: '', overview_why_1_desc: '', overview_why_1_icon: '',
        overview_why_2_title: '', overview_why_2_desc: '', overview_why_2_icon: '',
        overview_why_3_title: '', overview_why_3_desc: '', overview_why_3_icon: '',
        overview_why_4_title: '', overview_why_4_desc: '', overview_why_4_icon: '',
        // Vision / Mission Icons
        overview_vision_icon: '',
        overview_mission_icon: '',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetchOverviewSettings();
    }, []);

    const fetchOverviewSettings = async () => {
        try {
            const res = await fetch('/web/api/admin/overview');
            const data = await res.json();

            const defaultStats = [
                { num: "2010", label: "ESTABLISHED", suffix: "" },
                { num: "500", label: "PROJECTS COMPLETED", suffix: "+" },
                { num: "80", label: "TEAM MEMBERS", suffix: "+" },
                { num: "200", label: "SATISFIED CLIENTS", suffix: "+" },
            ];

            const defaultWhy = [
                { title: "EXPERIENCED TEAM", desc: "ทีมวิศวกรและสถาปนิกที่มีประสบการณ์มากกว่า 15 ปี ในโครงการทุกขนาด" },
                { title: "BIM TECHNOLOGY", desc: "นำเทคโนโลยี BIM มาใช้ในทุกขั้นตอน ลดข้อผิดพลาดและเพิ่มประสิทธิภาพ" },
                { title: "QUALITY ASSURANCE", desc: "ระบบควบคุมคุณภาพมาตรฐาน ISO เพื่อรับประกันผลงานที่ดีที่สุด" },
                { title: "CLIENT FOCUSED", desc: "ให้ความสำคัญกับความต้องการของลูกค้าเป็นอันดับแรก พร้อมให้คำปรึกษาตลอดโครงการ" },
            ];

            const loadedSettings: any = {
                overview_about_p1: data.overview_about_p1 || 'D-CEM Company Limited เป็นบริษัทวิศวกรรมและสถาปัตยกรรมชั้นนำ ที่ให้บริการด้านการออกแบบ และก่อสร้างอย่างครบวงจร ด้วยทีมงานมืออาชีพที่มีประสบการณ์ยาวนาน',
                overview_about_p2: data.overview_about_p2 || 'เรามุ่งมั่นในการนำเทคโนโลยี BIM (Building Information Modeling) มาใช้ในทุกขั้นตอนของโครงการ เพื่อให้ได้ผลงานที่มีคุณภาพสูงสุด ตรงต่อเวลา และอยู่ในงบประมาณที่กำหนด',
                overview_vision: data.overview_vision || 'เป็นผู้นำด้านวิศวกรรมและเทคโนโลยี BIMในภูมิภาคเอเชียตะวันออกเฉียงใต้',
                overview_mission: data.overview_mission || 'ส่งมอบงานวิศวกรรมคุณภาพสูง ด้วยเทคโนโลยีที่ทันสมัย และทีมงานที่มีความเชี่ยวชาญ',
                overview_show_about: data.overview_show_about ?? 'true',
                overview_show_stats: data.overview_show_stats ?? 'true',
                overview_show_why: data.overview_show_why ?? 'true',
            };

            for (let i = 1; i <= 4; i++) {
                loadedSettings[`overview_stat_${i}_num`] = data[`overview_stat_${i}_num`] || defaultStats[i - 1].num;
                loadedSettings[`overview_stat_${i}_label`] = data[`overview_stat_${i}_label`] || defaultStats[i - 1].label;
                loadedSettings[`overview_stat_${i}_suffix`] = data[`overview_stat_${i}_suffix`] || defaultStats[i - 1].suffix;

                loadedSettings[`overview_why_${i}_title`] = data[`overview_why_${i}_title`] || defaultWhy[i - 1].title;
                loadedSettings[`overview_why_${i}_desc`] = data[`overview_why_${i}_desc`] || defaultWhy[i - 1].desc;
            }

            setSettings(loadedSettings);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (key: string, value: string) => {
        setSettings((prev: any) => ({ ...prev, [key]: value }));
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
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
            if (data.url) {
                handleChange(key, data.url);
                setMessage('Image uploaded. Click Save to apply changes.');
            }
        } catch (err) {
            console.error('Upload failed:', err);
            setMessage('Failed to upload image.');
        }
    };

    const handleSave = async () => {
        setSaving(true);
        setMessage('');
        try {
            const res = await fetch('/web/api/admin/overview', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                setMessage('Overview settings saved successfully!');
            } else {
                setMessage('Failed to save overview settings.');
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
                    <h1 className="page-title">Overview Page Settings</h1>
                    <p className="page-subtitle">Manage the text content of the Company Overview page.</p>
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

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem', marginTop: '2rem' }}>
                <div className="settings-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0, fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem' }}>About Section (WHO WE ARE)</h3>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--admin-text)' }}>
                            <input
                                type="checkbox"
                                checked={settings.overview_show_about === 'true'}
                                onChange={(e) => handleChange('overview_show_about', e.target.checked ? 'true' : 'false')}
                                style={{ transform: 'scale(1.2)' }}
                            />
                            Show this section on website
                        </label>
                    </div>

                    <div style={{ marginBottom: '1.5rem' }}>
                        <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Paragraph 1</label>
                        <textarea
                            value={settings.overview_about_p1}
                            onChange={(e) => handleChange('overview_about_p1', e.target.value)}
                            className="form-control"
                            rows={3}
                            style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                        />
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Paragraph 2</label>
                        <textarea
                            value={settings.overview_about_p2}
                            onChange={(e) => handleChange('overview_about_p2', e.target.value)}
                            className="form-control"
                            rows={3}
                            style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                        />
                    </div>

                    <h3 style={{ marginBottom: '1.5rem', fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>Vision & Mission</h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '1.5rem' }}>
                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Vision Text</label>
                            <textarea
                                value={settings.overview_vision}
                                onChange={(e) => handleChange('overview_vision', e.target.value)}
                                className="form-control"
                                rows={2}
                                style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px', marginBottom: '1rem' }}
                            />
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Vision Icon (Small Image)</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {settings.overview_vision_icon && (
                                    <img src={settings.overview_vision_icon} alt="Vision Icon" style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#f0f0f0', borderRadius: '4px' }} />
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, 'overview_vision_icon')}
                                    style={{ fontSize: '0.8rem' }}
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Mission Text</label>
                            <textarea
                                value={settings.overview_mission}
                                onChange={(e) => handleChange('overview_mission', e.target.value)}
                                className="form-control"
                                rows={2}
                                style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px', marginBottom: '1rem' }}
                            />
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Mission Icon (Small Image)</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {settings.overview_mission_icon && (
                                    <img src={settings.overview_mission_icon} alt="Mission Icon" style={{ width: '40px', height: '40px', objectFit: 'contain', background: '#f0f0f0', borderRadius: '4px' }} />
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, 'overview_mission_icon')}
                                    style={{ fontSize: '0.8rem' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="settings-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0, fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem' }}>Company Stats</h3>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--admin-text)' }}>
                            <input
                                type="checkbox"
                                checked={settings.overview_show_stats === 'true'}
                                onChange={(e) => handleChange('overview_show_stats', e.target.checked ? 'true' : 'false')}
                                style={{ transform: 'scale(1.2)' }}
                            />
                            Show this section on website
                        </label>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                        {[1, 2, 3, 4].map((num) => (
                            <div key={`stat_${num}`} style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eaeaea' }}>
                                <h4 style={{ marginBottom: '1rem', fontWeight: 600, color: '#333' }}>Stat Box {num}</h4>
                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.8rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Number</label>
                                        <input
                                            type="text"
                                            value={settings[`overview_stat_${num}_num`] || ''}
                                            onChange={(e) => handleChange(`overview_stat_${num}_num`, e.target.value)}
                                            className="form-control"
                                            style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '6px' }}
                                        />
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Suffix (+, %)</label>
                                        <input
                                            type="text"
                                            value={settings[`overview_stat_${num}_suffix`] || ''}
                                            onChange={(e) => handleChange(`overview_stat_${num}_suffix`, e.target.value)}
                                            className="form-control"
                                            style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '6px' }}
                                        />
                                    </div>
                                </div>
                                <div style={{ flex: 1 }}>
                                    <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Label Text</label>
                                    <input
                                        type="text"
                                        value={settings[`overview_stat_${num}_label`] || ''}
                                        onChange={(e) => handleChange(`overview_stat_${num}_label`, e.target.value)}
                                        className="form-control"
                                        style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '6px' }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Why Choose Us Section */}
                <div className="settings-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3 style={{ margin: 0, fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem' }}>Why Choose Us</h3>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--admin-text)' }}>
                            <input
                                type="checkbox"
                                checked={settings.overview_show_why === 'true'}
                                onChange={(e) => handleChange('overview_show_why', e.target.checked ? 'true' : 'false')}
                                style={{ transform: 'scale(1.2)' }}
                            />
                            Show this section on website
                        </label>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                        {[1, 2, 3, 4].map((num) => (
                            <div key={`why_${num}`} style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', border: '1px solid #eaeaea' }}>
                                <h4 style={{ marginBottom: '1rem', fontWeight: 600, color: '#333' }}>Feature Box {num}</h4>
                                <div style={{ flex: 1, marginBottom: '0.8rem' }}>
                                    <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Title</label>
                                    <input
                                        type="text"
                                        value={settings[`overview_why_${num}_title`] || ''}
                                        onChange={(e) => handleChange(`overview_why_${num}_title`, e.target.value)}
                                        className="form-control"
                                        style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '6px' }}
                                    />
                                </div>
                                <div style={{ flex: 1, marginBottom: '0.8rem' }}>
                                    <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Description</label>
                                    <textarea
                                        value={settings[`overview_why_${num}_desc`] || ''}
                                        onChange={(e) => handleChange(`overview_why_${num}_desc`, e.target.value)}
                                        className="form-control"
                                        rows={2}
                                        style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '6px', marginBottom: '0.8rem' }}
                                    />
                                    <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Icon (Small Image)</label>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        {settings[`overview_why_${num}_icon`] && (
                                            <img src={settings[`overview_why_${num}_icon`]} alt={`Why icon ${num}`} style={{ width: '32px', height: '32px', objectFit: 'contain', background: '#f0f0f0', borderRadius: '4px' }} />
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => handleImageUpload(e, `overview_why_${num}_icon`)}
                                            style={{ fontSize: '0.8rem' }}
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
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
                    resize: vertical;
                }
                .form-control:focus {
                    outline: none;
                    border-color: var(--admin-primary);
                }
            `}</style>
        </div>
    );
}
