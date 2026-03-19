'use client';

import { useState, useEffect } from 'react';

export default function AdminBIMPage() {
    const [settings, setSettings] = useState<any>({
        bim_intro_p1: '', bim_intro_p2: '',
        bim_benefit_1: '', bim_benefit_2: '', bim_benefit_3: '', bim_benefit_4: '', bim_benefit_5: '',
        bim_service_1_title: '', bim_service_1_desc: '', bim_service_1_icon: '',
        bim_service_2_title: '', bim_service_2_desc: '', bim_service_2_icon: '',
        bim_service_3_title: '', bim_service_3_desc: '', bim_service_3_icon: '',
        bim_service_4_title: '', bim_service_4_desc: '', bim_service_4_icon: '',
        bim_service_5_title: '', bim_service_5_desc: '', bim_service_5_icon: '',
        bim_service_6_title: '', bim_service_6_desc: '', bim_service_6_icon: '',
        bim_show_intro: 'true',
        bim_show_grid: 'true',
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState('');

    const defaultBimParams = {
        bim_intro_p1: 'BIM (Building Information Modeling) ไม่ใช่แค่การเขียนแบบ 3 มิติ แต่เป็นกระบวนการทำงานที่สร้างและจัดการข้อมูลของอาคารตั้งแต่เริ่มต้นจนจบโครงการ',
        bim_intro_p2: 'ที่ D-CEM เราประยุกต์ใช้ BIM เพื่อช่วยให้เจ้าของโครงการ ผู้รับเหมา และทีมผู้ออกแบบ สามารถทำงานร่วมกันได้อย่างมีประสิทธิภาพ ลดข้อผิดพลาดในการก่อสร้าง (Clash Detection) ควบคุมงบประมาณและเวลาได้แม่นยำยิ่งขึ้น',
        bim_benefit_1: '✨ เห็นภาพรวมของโครงการชัดเจนขึ้นก่อนสร้างจริง',
        bim_benefit_2: '📉 ลดข้อผิดพลาด (Rework) ระหว่างการก่อสร้าง',
        bim_benefit_3: '⏱️ ควบคุมเวลาและงบประมาณได้อย่างแม่นยำ',
        bim_benefit_4: '🤝 เพิ่มประสิทธิภาพในการประสานงานระหว่างทีม',
        bim_benefit_5: '📊 ง่ายต่อการบริหารจัดการอาคาร (Facility Management)',
    };

    const defaultServices = [
        { title: "3D MODELING", desc: "สร้างโมเดล 3 มิติ สถาปัตยกรรม โครงสร้าง และระบบประกอบอาคาร (MEP) ที่มีความถูกต้องและแม่นยำสูง (LOD 100 - LOD 500)" },
        { title: "CLASH DETECTION", desc: "ตรวจสอบจุดตัดหรือการชนกันของงานโครงสร้างและงานระบบก่อนการก่อสร้างจริง เพื่อแก้ไขปัญหาล่วงหน้า" },
        { title: "4D SCHEDULING", desc: "จำลองแผนงานก่อสร้างร่วมกับโมเดล 3 มิติ เพื่อวิเคราะห์และวางแผนระยะเวลาการทำงาน (Time & Schedule)" },
        { title: "5D COST ESTIMATION", desc: "ถอดปริมาณงานจากโมเดล BIM โดยตรง เพื่อประเมินราคาก่อสร้างและวางแผนงบประมาณ (Cost & Quantity)" },
        { title: "AS-BUILT & 6D/7D", desc: "ส่งมอบโมเดล As-Built ที่ตรงกับหน้างานจริง สำหรับใช้ในการดูแลรักษาและบริหารอาคาร (Facility Management)" },
        { title: "BIM CONSULTING", desc: "ให้คำปรึกษาและวางระบบการทำงาน BIM (BIM Execution Plan) สำหรับองค์กรและโครงการต่างๆ" },
    ];

    useEffect(() => {
        fetchBIMSettings();
    }, []);

    const fetchBIMSettings = async () => {
        try {
            const res = await fetch('/web/api/admin/bim');
            const data = await res.json();

            const loadedSettings: any = {
                bim_show_intro: data.bim_show_intro ?? 'true',
                bim_show_grid: data.bim_show_grid ?? 'true',
            };
            // Load Intro & Benefits
            ['bim_intro_p1', 'bim_intro_p2', 'bim_benefit_1', 'bim_benefit_2', 'bim_benefit_3', 'bim_benefit_4', 'bim_benefit_5'].forEach(key => {
                loadedSettings[key] = data[key] || (defaultBimParams as any)[key];
            });

            // Load Services
            for (let i = 1; i <= 6; i++) {
                loadedSettings[`bim_service_${i}_title`] = data[`bim_service_${i}_title`] || defaultServices[i - 1].title;
                loadedSettings[`bim_service_${i}_desc`] = data[`bim_service_${i}_desc`] || defaultServices[i - 1].desc;
                loadedSettings[`bim_service_${i}_icon`] = data[`bim_service_${i}_icon`] || '';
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
            const res = await fetch('/web/api/admin/bim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings),
            });
            if (res.ok) {
                setMessage('BIM settings saved successfully!');
            } else {
                setMessage('Failed to save BIM settings.');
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
                    <h1 className="page-title">BIM Page Settings</h1>
                    <p className="page-subtitle">Manage text content and cards on the BIM Services page.</p>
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
                            checked={settings.bim_show_intro === 'true'}
                            onChange={(e) => handleChange('bim_show_intro', e.target.checked ? 'true' : 'false')}
                            style={{ transform: 'scale(1.2)' }}
                        />
                        Show "TRANSFORMING WORKFLOWS" Intro
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', color: 'var(--admin-text)' }}>
                        <input
                            type="checkbox"
                            checked={settings.bim_show_grid === 'true'}
                            onChange={(e) => handleChange('bim_show_grid', e.target.checked ? 'true' : 'false')}
                            style={{ transform: 'scale(1.2)' }}
                        />
                        Show "BIM EXPERTISE" Grid
                    </label>
                </div>
            </div>

            {/* Intro & Benefits Section */}
            <div className="settings-item" style={{ background: 'white', padding: '2rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginTop: '2rem' }}>
                <h3 style={{ marginBottom: '1.5rem', fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem' }}>Intro & What is BIM</h3>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Intro Paragraph 1</label>
                    <textarea
                        value={settings.bim_intro_p1}
                        onChange={(e) => handleChange('bim_intro_p1', e.target.value)}
                        className="form-control"
                        rows={2}
                        style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Intro Paragraph 2</label>
                    <textarea
                        value={settings.bim_intro_p2}
                        onChange={(e) => handleChange('bim_intro_p2', e.target.value)}
                        className="form-control"
                        rows={3}
                        style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                    />
                </div>

                <h3 style={{ marginBottom: '1.5rem', fontWeight: 600, color: 'var(--admin-primary)', fontSize: '1.25rem', borderTop: '1px solid #eee', paddingTop: '2rem' }}>Key Benefits (List Items)</h3>

                {[1, 2, 3, 4, 5].map((num) => (
                    <div key={`benefit_${num}`} style={{ marginBottom: '1rem' }}>
                        <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Benefit {num} (include emoji if desired)</label>
                        <input
                            type="text"
                            value={settings[`bim_benefit_${num}`]}
                            onChange={(e) => handleChange(`bim_benefit_${num}`, e.target.value)}
                            className="form-control"
                            style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                        />
                    </div>
                ))}
            </div>

            {/* BIM Services Grid */}
            <h3 style={{ marginTop: '3rem', marginBottom: '1rem', fontWeight: 600, color: '#1f2937', fontSize: '1.5rem' }}>BIM Expertise Cards</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {[1, 2, 3, 4, 5, 6].map((num) => (
                    <div key={`bim_service_${num}`} className="settings-item" style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #eee', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h4 style={{ marginBottom: '1rem', fontWeight: 600, color: 'var(--admin-primary)' }}>Expertise Card {num}</h4>

                        <div style={{ marginBottom: '1rem' }}>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Title</label>
                            <input
                                type="text"
                                value={settings[`bim_service_${num}_title`]}
                                onChange={(e) => handleChange(`bim_service_${num}_title`, e.target.value)}
                                className="form-control"
                                style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px' }}
                            />
                        </div>

                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block' }}>Description</label>
                            <textarea
                                value={settings[`bim_service_${num}_desc`]}
                                onChange={(e) => handleChange(`bim_service_${num}_desc`, e.target.value)}
                                className="form-control"
                                rows={3}
                                style={{ width: '100%', color: 'black', backgroundColor: 'white', borderRadius: '8px', marginBottom: '1rem' }}
                            />
                        </div>

                        <div>
                            <label className="form-label" style={{ color: 'var(--admin-text-semi)', marginBottom: '0.5rem', display: 'block', fontSize: '0.85rem' }}>Card Image (Header)</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                {settings[`bim_service_${num}_icon`] && (
                                    <img src={settings[`bim_service_${num}_icon`]} alt={`BIM service icon ${num}`} style={{ width: '60px', height: '40px', objectFit: 'cover', background: '#f0f0f0', borderRadius: '4px' }} />
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => handleImageUpload(e, `bim_service_${num}_icon`)}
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
