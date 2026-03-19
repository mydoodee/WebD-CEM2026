'use client';

import { useState, useEffect } from 'react';

export default function AdminServicesPage() {
    const [settings, setSettings] = useState<any>({
        service_1_title: '', service_1_desc: '', service_1_icon: '',
        service_2_title: '', service_2_desc: '', service_2_icon: '',
        service_3_title: '', service_3_desc: '', service_3_icon: '',
        service_4_title: '', service_4_desc: '', service_4_icon: '',
        service_5_title: '', service_5_desc: '', service_5_icon: '',
        service_6_title: '', service_6_desc: '', service_6_icon: '',
        services_show_grid: 'true',
        services_show_process: 'true',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    const defaultServices = [
        { title: "ARCHITECTURE DESIGN", desc: "ออกแบบสถาปัตยกรรมครบวงจร ทั้งอาคารพาณิชย์ ที่อยู่อาศัย และอาคารสาธารณะ ด้วยแนวคิดที่ทันสมัยและใส่ใจสิ่งแวดล้อม" },
        { title: "STRUCTURAL ENGINEERING", desc: "วิเคราะห์และออกแบบโครงสร้างอาคารทุกประเภท รวมถึงงานฐานราก โครงสร้างเหล็ก และคอนกรีตเสริมเหล็ก" },
        { title: "MEP ENGINEERING", desc: "ออกแบบระบบไฟฟ้า ประปา สุขาภิบาล ระบบปรับอากาศ และระบบดับเพลิง ให้ตรงตามมาตรฐานสากล" },
        { title: "INTERIOR DESIGN", desc: "ออกแบบตกแต่งภายในที่สวยงามและใช้งานได้จริง ตอบโจทย์ทั้งความสวยงามและฟังก์ชันการใช้งาน" },
        { title: "PROJECT MANAGEMENT", desc: "บริหารจัดการโครงการตั้งแต่เริ่มต้นจนเสร็จสิ้น ควบคุมงบประมาณ เวลา และคุณภาพอย่างมืออาชีพ" },
        { title: "CONSULTING", desc: "ให้คำปรึกษาด้านวิศวกรรมและสถาปัตยกรรม รวมถึงการประเมินโครงสร้าง และแนวทางการปรับปรุงอาคาร" },
    ];

    useEffect(() => {
        fetchServicesSettings();
    }, []);

    const fetchServicesSettings = async () => {
        try {
            const res = await fetch('/web/api/admin/services');
            const data = await res.json();

            const loadedSettings: any = {
                services_show_grid: data.services_show_grid ?? 'true',
                services_show_process: data.services_show_process ?? 'true',
            };
            for (let i = 1; i <= 6; i++) {
                loadedSettings[`service_${i}_title`] = data[`service_${i}_title`] || defaultServices[i - 1].title;
                loadedSettings[`service_${i}_desc`] = data[`service_${i}_desc`] || defaultServices[i - 1].desc;
                loadedSettings[`service_${i}_icon`] = data[`service_${i}_icon`] || '';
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
            const res = await fetch('/web/api/admin/services', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                setMessage('Services settings saved successfully!');
            } else {
                setMessage('Failed to save services settings.');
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
                    <h1 className="page-title">Services Page Settings</h1>
                    <p className="page-subtitle">Manage the 6 service cards displayed on the Services page.</p>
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

            <div className="settings-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1rem', fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem' }}>Section Visibility</h3>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--admin-text)' }}>
                        <input
                            type="checkbox"
                            checked={settings.services_show_grid === 'true'}
                            onChange={(e) => handleChange('services_show_grid', e.target.checked ? 'true' : 'false')}
                            style={{ transform: 'scale(1.2)' }}
                        />
                        Show "WHAT WE OFFER" Grid
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--admin-text)' }}>
                        <input
                            type="checkbox"
                            checked={settings.services_show_process === 'true'}
                            onChange={(e) => handleChange('services_show_process', e.target.checked ? 'true' : 'false')}
                            style={{ transform: 'scale(1.2)' }}
                        />
                        Show "OUR PROCESS" Section
                    </label>
                </div>
            </div>

            <h3 style={{ marginTop: '2rem', marginBottom: '1rem', fontWeight: 600, color: '#1f2937', fontSize: '1.5rem' }}>Service Cards</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {[1, 2, 3, 4, 5, 6].map((num) => (
                    <div key={num} className="settings-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ marginBottom: '1rem', fontWeight: 600, color: 'var(--admin-primary)' }}>Service {num}</h3>

                        <div style={{ marginBottom: '1rem' }}>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Title</label>
                            <input
                                type="text"
                                value={settings[`service_${num}_title`]}
                                onChange={(e) => handleChange(`service_${num}_title`, e.target.value)}
                                className="form-control"
                                style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                            />
                        </div>

                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Description</label>
                            <textarea
                                value={settings[`service_${num}_desc`]}
                                onChange={(e) => handleChange(`service_${num}_desc`, e.target.value)}
                                className="form-control"
                                rows={3}
                                style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px', marginBottom: '1rem' }}
                            />
                        </div>

                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Card Image (Header)</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {settings[`service_${num}_icon`] && (
                                    <img src={settings[`service_${num}_icon`]} alt={`Service icon ${num}`} style={{ width: '60px', height: '40px', objectFit: 'cover', background: '#f0f0f0', borderRadius: '4px' }} />
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, `service_${num}_icon`)}
                                    style={{ fontSize: '0.8rem' }}
                                />
                            </div>
                        </div>
                    </div>
                ))}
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
