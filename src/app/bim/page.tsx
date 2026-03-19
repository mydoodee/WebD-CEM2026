"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BIMPage() {
    const [bimData, setBimData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/web/api/bim")
            .then((res) => res.json())
            .then((data) => setBimData(data))
            .catch((err) => console.error("Failed to fetch bim data", err))
            .finally(() => setLoading(false));
    }, []);

    const introP1 = bimData?.bim_intro_p1 || "";
    const introP2 = bimData?.bim_intro_p2 || "";
    const benefits = bimData ? [
        bimData.bim_benefit_1,
        bimData.bim_benefit_2,
        bimData.bim_benefit_3,
        bimData.bim_benefit_4,
        bimData.bim_benefit_5,
    ].filter(Boolean) : [];

    const servicesList = bimData ? [
        { icon: "🧊", iconKey: "bim_service_1_icon", title: bimData.bim_service_1_title, desc: bimData.bim_service_1_desc },
        { icon: "⚔️", iconKey: "bim_service_2_icon", title: bimData.bim_service_2_title, desc: bimData.bim_service_2_desc },
        { icon: "⏳", iconKey: "bim_service_3_icon", title: bimData.bim_service_3_title, desc: bimData.bim_service_3_desc },
        { icon: "💰", iconKey: "bim_service_4_icon", title: bimData.bim_service_4_title, desc: bimData.bim_service_4_desc },
        { icon: "🏢", iconKey: "bim_service_5_icon", title: bimData.bim_service_5_title, desc: bimData.bim_service_5_desc },
        { icon: "🎓", iconKey: "bim_service_6_icon", title: bimData.bim_service_6_title, desc: bimData.bim_service_6_desc },
    ].filter(s => s.title) : [];

    const showIntro = bimData && bimData.bim_show_intro !== 'false' && (introP1 || introP2 || benefits.length > 0);
    const showGrid = bimData && bimData.bim_show_grid !== 'false' && servicesList.length > 0;

    return (
        <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Header />

            {/* Hero Banner */}
            <section style={styles.heroBanner}>
                <div style={styles.heroOverlay} />
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>BIM SERVICES</h1>
                    <p style={styles.heroSubtitle}>Building Information Modeling</p>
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
                    {/* Intro / What is BIM */}
                    {showIntro && (
                        <section style={styles.section}>
                            <div style={styles.container}>
                                <div style={styles.introGrid}>
                                    <div style={styles.introText}>
                                        <h2 style={styles.sectionTitle}>TRANSFORMING WORKFLOWS WITH BIM</h2>
                                        <div style={styles.titleBar} />
                                        {introP1 && (
                                            <p style={styles.paragraph}>
                                                <strong>BIM (Building Information Modeling)</strong> {introP1.replace("BIM (Building Information Modeling) ", "")}
                                            </p>
                                        )}
                                        {introP2 && (
                                            <p style={styles.paragraph}>{introP2}</p>
                                        )}
                                    </div>
                                    {benefits.length > 0 && (
                                        <div style={styles.benefitsBox}>
                                            <h3 style={styles.boxTitle}>KEY BENEFITS</h3>
                                            <ul style={styles.benefitList}>
                                                {benefits.map((b, i) => <li key={i}>{b}</li>)}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* BIM Services Grid */}
                    {showGrid && (
                        <section style={styles.servicesSection}>
                            <div style={styles.container}>
                                <h2 style={{ ...styles.sectionTitle, textAlign: "center" }}>OUR BIM EXPERTISE</h2>
                                <div style={{ ...styles.titleBar, margin: "0 auto 48px auto" }} />

                                <div style={styles.bimGrid}>
                                    {servicesList.map((item, i) => (
                                        <div key={i} style={styles.bimCard}>
                                            {bimData[item.iconKey] ? (
                                                <div style={styles.bimCardHeader}>
                                                    <img src={bimData[item.iconKey]} alt={item.title} style={styles.bimCardImage} />
                                                </div>
                                            ) : (
                                                <div style={styles.bimIcon}>{item.icon}</div>
                                            )}
                                            <div style={{ padding: '0 28px 36px 28px' }}>
                                                <h3 style={styles.bimTitle}>{item.title}</h3>
                                                {item.desc && <p style={styles.bimDesc}>{item.desc}</p>}
                                            </div>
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
        position: "relative", height: "200px",
        background: "linear-gradient(135deg, #1d8a6e 0%, #156b55 50%, #0f4f3d 100%)",
        display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
    },
    heroOverlay: {
        position: "absolute", inset: 0,
        background: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    },
    heroContent: { position: "relative", zIndex: 1, textAlign: "center", animation: "fadeUp 0.8s ease-out" },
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

    section: { padding: "70px 10%", background: "#fff" },
    servicesSection: { padding: "70px 10%", background: "#f8f9fa" },
    container: { maxWidth: "1400px", margin: "0 auto" },

    sectionTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "32px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "4px", marginBottom: "8px",
    },
    titleBar: {
        width: "50px", height: "3px", background: "#1d8a6e",
        borderRadius: "2px", marginBottom: "28px",
    },

    /* Intro */
    introGrid: {
        display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "48px", alignItems: "start",
    },
    introText: { animation: "fadeUp 0.6s ease-out" },
    paragraph: {
        fontFamily: "'Prompt', sans-serif", fontSize: "16px", color: "#555",
        lineHeight: "1.8", marginBottom: "16px",
    },
    benefitsBox: {
        background: "rgba(29,138,110,0.05)", borderRadius: "14px", padding: "32px",
        border: "1px solid rgba(29,138,110,0.15)", animation: "fadeUp 0.8s ease-out",
    },
    boxTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "20px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "2px", marginBottom: "20px",
        borderBottom: "2px solid rgba(29,138,110,0.2)", paddingBottom: "12px",
    },
    benefitList: {
        listStyle: "none", padding: 0, margin: 0,
        display: "flex", flexDirection: "column", gap: "16px",
        fontFamily: "'Prompt', sans-serif", fontSize: "15px", color: "#444",
        lineHeight: "1.5",
    },

    /* BIM Grid */
    bimGrid: {
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px",
    },
    bimCard: {
        background: "#fff", borderRadius: "14px", padding: 0,
        border: "1px solid #f0f0f0", boxShadow: "0 4px 16px rgba(0,0,0,0.03)",
        transition: "transform 0.2s, box-shadow 0.2s",
        display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center",
        overflow: "hidden",
    },
    bimCardHeader: {
        width: "100%",
        height: "220px", /* Make it slightly taller for better proportion */
        display: "block",
        marginBottom: "20px",
        overflow: "hidden", /* Ensure image edge respects card rounding */
    },
    bimCardImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover", /* Ensures it stretches to cover the box completely */
        display: "block",
    },
    bimIcon: { fontSize: "40px", marginBottom: "20px", marginTop: "36px" },
    bimTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "17px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "2px", marginBottom: "12px",
    },
    bimDesc: {
        fontFamily: "'Prompt', sans-serif", fontSize: "14px", color: "#666",
        lineHeight: "1.6",
    },
};
