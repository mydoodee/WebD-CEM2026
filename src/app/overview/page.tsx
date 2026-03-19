"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function OverviewPage() {
    const [overviewData, setOverviewData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/web/api/overview")
            .then((res) => res.json())
            .then((data) => setOverviewData(data))
            .catch((err) => console.error("Failed to fetch overview data", err))
            .finally(() => setLoading(false));
    }, []);

    const aboutP1 = overviewData?.overview_about_p1 || "";
    const aboutP2 = overviewData?.overview_about_p2 || "";
    const vision = overviewData?.overview_vision || "";
    const mission = overviewData?.overview_mission || "";
    const showAbout = overviewData && overviewData.overview_show_about !== 'false' && (aboutP1 || aboutP2 || vision || mission);
    const showStats = overviewData && overviewData.overview_show_stats !== 'false' && (overviewData.overview_stat_1_num || overviewData.overview_stat_2_num || overviewData.overview_stat_3_num || overviewData.overview_stat_4_num);
    const showWhy = overviewData && overviewData.overview_show_why !== 'false' && (overviewData.overview_why_1_title || overviewData.overview_why_2_title || overviewData.overview_why_3_title || overviewData.overview_why_4_title);

    return (
        <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Header />

            {/* Hero Banner */}
            <section style={styles.heroBanner}>
                <div style={styles.heroOverlay} />
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>COMPANY OVERVIEW</h1>
                    <p style={styles.heroSubtitle}>Architecture · Civil · BIM</p>
                    <div style={styles.heroDivider} />
                </div>
            </section>

            {loading ? (
                <div style={styles.loadingBox}>
                    <div style={styles.spinner} />
                    <p style={{ color: "#999", marginTop: "16px", fontFamily: "'Prompt', sans-serif" }}>Loading...</p>
                </div>
            ) : (
                <>
                    {/* About Section */}
                    {showAbout && (
                        <section style={styles.section}>
                            <div style={styles.container}>
                                <div style={styles.aboutGrid}>
                                    <div style={styles.aboutText}>
                                        <h2 style={styles.sectionTitle}>WHO WE ARE</h2>
                                        <div style={styles.titleBar} />
                                        {aboutP1 && aboutP1.split('\n').filter((p: string) => p.trim() !== '').map((para: string, i: number) => (
                                            <p key={`p1-${i}`} style={{ ...styles.paragraph, textIndent: "2.5em" }}>
                                                {para}
                                            </p>
                                        ))}
                                        {aboutP2 && aboutP2.split('\n').filter((p: string) => p.trim() !== '').map((para: string, i: number) => (
                                            <p key={`p2-${i}`} style={{ ...styles.paragraph, textIndent: "2.5em" }}>
                                                {para}
                                            </p>
                                        ))}
                                    </div>
                                    <div style={styles.aboutVisual}>
                                        {vision && (
                                            <div style={styles.visionCard}>
                                                <div style={styles.visionIcon}>
                                                    {overviewData.overview_vision_icon ? (
                                                        <img src={overviewData.overview_vision_icon} alt="Vision Icon" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                                                    ) : "🎯"}
                                                </div>
                                                <h3 style={styles.visionTitle}>VISION</h3>
                                                <p style={styles.visionText}>{vision}</p>
                                            </div>
                                        )}
                                        {mission && (
                                            <div style={styles.visionCard}>
                                                <div style={styles.visionIcon}>
                                                    {overviewData.overview_mission_icon ? (
                                                        <img src={overviewData.overview_mission_icon} alt="Mission Icon" style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                                                    ) : "🚀"}
                                                </div>
                                                <h3 style={styles.visionTitle}>MISSION</h3>
                                                <p style={styles.visionText}>{mission}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Stats Section */}
                    {showStats && (
                        <section style={styles.statsSection}>
                            <div style={styles.container}>
                                <div style={styles.statsGrid}>
                                    {[
                                        { number: overviewData.overview_stat_1_num, label: overviewData.overview_stat_1_label, suffix: overviewData.overview_stat_1_suffix || "" },
                                        { number: overviewData.overview_stat_2_num, label: overviewData.overview_stat_2_label, suffix: overviewData.overview_stat_2_suffix || "" },
                                        { number: overviewData.overview_stat_3_num, label: overviewData.overview_stat_3_label, suffix: overviewData.overview_stat_3_suffix || "" },
                                        { number: overviewData.overview_stat_4_num, label: overviewData.overview_stat_4_label, suffix: overviewData.overview_stat_4_suffix || "" },
                                    ].filter(stat => stat.number && stat.label).map((stat, i) => (
                                        <div key={i} style={styles.statCard}>
                                            <span style={styles.statNumber}>{stat.number}<span style={styles.statSuffix}>{stat.suffix}</span></span>
                                            <span style={styles.statLabel}>{stat.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Why Choose Us */}
                    {showWhy && (
                        <section style={styles.section}>
                            <div style={styles.container}>
                                <h2 style={{ ...styles.sectionTitle, textAlign: "center" }}>WHY CHOOSE US</h2>
                                <div style={{ ...styles.titleBar, margin: "0 auto 48px auto" }} />
                                <div style={styles.whyGrid}>
                                    {[
                                        {
                                            icon: "⚡",
                                            iconKey: "overview_why_1_icon",
                                            title: overviewData.overview_why_1_title,
                                            desc: overviewData.overview_why_1_desc,
                                        },
                                        {
                                            icon: "🏗️",
                                            iconKey: "overview_why_2_icon",
                                            title: overviewData.overview_why_2_title,
                                            desc: overviewData.overview_why_2_desc,
                                        },
                                        {
                                            icon: "✅",
                                            iconKey: "overview_why_3_icon",
                                            title: overviewData.overview_why_3_title,
                                            desc: overviewData.overview_why_3_desc,
                                        },
                                        {
                                            icon: "🤝",
                                            iconKey: "overview_why_4_icon",
                                            title: overviewData.overview_why_4_title,
                                            desc: overviewData.overview_why_4_desc,
                                        },
                                    ].filter(item => item.title).map((item, i) => (
                                        <div key={i} style={styles.whyCard}>
                                            {overviewData[item.iconKey] ? (
                                                <div style={styles.whyCardHeader}>
                                                    <img src={overviewData[item.iconKey]} alt={item.title} style={styles.whyCardImage} />
                                                </div>
                                            ) : (
                                                <div style={styles.whyIcon}>{item.icon}</div>
                                            )}
                                            <h3 style={styles.whyTitle}>{item.title}</h3>
                                            {item.desc && <p style={styles.whyDesc}>{item.desc}</p>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}
                </>
            )}

            <Footer />

            <style jsx>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                @keyframes spin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </main>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    heroBanner: {
        position: "relative",
        height: "200px",
        background: "linear-gradient(135deg, #1d8a6e 0%, #156b55 50%, #0f4f3d 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    heroOverlay: {
        position: "absolute",
        inset: 0,
        background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    },
    heroContent: {
        position: "relative", zIndex: 1, textAlign: "center", animation: "fadeUp 0.8s ease-out",
    },
    heroTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "44px", fontWeight: 700,
        color: "#fff", letterSpacing: "6px", marginBottom: "6px",
    },
    heroSubtitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "15px", fontWeight: 400,
        color: "rgba(255,255,255,0.8)", letterSpacing: "3px", textTransform: "uppercase",
    },
    heroDivider: {
        width: "50px", height: "3px", background: "rgba(255,255,255,0.5)",
        margin: "12px auto 0", borderRadius: "2px",
    },

    loadingBox: {
        display: "flex", flexDirection: "column" as any, alignItems: "center",
        justifyContent: "center", minHeight: "300px", flex: 1,
    },
    spinner: {
        width: "40px", height: "40px", border: "3px solid #e8e8e8",
        borderTop: "3px solid #1d8a6e", borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
    },

    section: {
        padding: "70px 10%",
        background: "#fff",
    },
    container: {
        maxWidth: "1400px", margin: "0 auto",
    },
    sectionTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "32px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "4px", marginBottom: "8px",
    },
    titleBar: {
        width: "50px", height: "3px", background: "#1d8a6e",
        borderRadius: "2px", marginBottom: "28px",
    },

    /* About */
    aboutGrid: {
        display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "48px", alignItems: "start",
    },
    aboutText: { animation: "fadeUp 0.6s ease-out" },
    paragraph: {
        fontFamily: "'Prompt', sans-serif", fontSize: "14px", color: "#555",
        lineHeight: "1.8", marginBottom: "16px",
    },
    aboutVisual: {
        display: "flex", flexDirection: "column", gap: "20px", animation: "fadeUp 0.8s ease-out",
    },
    visionCard: {
        background: "#f8f9fa", borderRadius: "14px", padding: "28px",
        border: "1px solid #f0f0f0",
    },
    visionIcon: { fontSize: "28px", marginBottom: "10px" },
    visionTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "18px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "3px", marginBottom: "8px",
    },
    visionText: {
        fontFamily: "'Prompt', sans-serif", fontSize: "14px", color: "#666", lineHeight: "1.6",
    },

    /* Stats */
    statsSection: {
        padding: "60px 10%",
        background: "linear-gradient(135deg, #1d8a6e 0%, #156b55 100%)",
    },
    statsGrid: {
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px",
        maxWidth: "1400px", margin: "0 auto",
    },
    statCard: {
        textAlign: "center", padding: "32px 16px",
        background: "rgba(255,255,255,0.1)", borderRadius: "14px",
        backdropFilter: "blur(10px)",
    },
    statNumber: {
        fontFamily: "'Prompt', sans-serif", fontSize: "48px", fontWeight: 700,
        color: "#fff", display: "block", lineHeight: "1.1",
    },
    statSuffix: { fontSize: "32px", color: "rgba(255,255,255,0.7)" },
    statLabel: {
        fontFamily: "'Prompt', sans-serif", fontSize: "12px", fontWeight: 600,
        color: "rgba(255,255,255,0.7)", letterSpacing: "2px", marginTop: "8px", display: "block",
    },

    /* Why Choose Us */
    whyGrid: {
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px",
    },
    whyCard: {
        background: "#f8f9fa", borderRadius: "14px", padding: "0 24px 32px 24px",
        border: "1px solid #f0f0f0", textAlign: "center",
        transition: "transform 0.2s, box-shadow 0.2s",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
    },
    whyCardHeader: {
        height: "140px",
        background: "#f1f3f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "20px",
        marginRight: "-24px",
        marginLeft: "-24px",
        width: "calc(100% + 48px)",
    },
    whyCardImage: {
        width: "100%",
        height: "140px",
        objectFit: "cover",
    },
    whyIcon: {
        fontSize: "36px", marginBottom: "16px", marginTop: "32px",
    },
    whyTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "16px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "2px", marginBottom: "12px",
    },
    whyDesc: {
        fontFamily: "'Prompt', sans-serif", fontSize: "14px", color: "#666", lineHeight: "1.6",
    },
};
