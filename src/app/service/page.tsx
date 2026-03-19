"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ServicePage() {
    const [servicesData, setServicesData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/web/api/services")
            .then((res) => res.json())
            .then((data) => setServicesData(data))
            .catch((err) => console.error("Failed to fetch services data", err))
            .finally(() => setLoading(false));
    }, []);

    const servicesList = servicesData ? [
        { icon: "🏛️", iconKey: "service_1_icon", title: servicesData.service_1_title, desc: servicesData.service_1_desc },
        { icon: "🏗️", iconKey: "service_2_icon", title: servicesData.service_2_title, desc: servicesData.service_2_desc },
        { icon: "⚡", iconKey: "service_3_icon", title: servicesData.service_3_title, desc: servicesData.service_3_desc },
        { icon: "🎨", iconKey: "service_4_icon", title: servicesData.service_4_title, desc: servicesData.service_4_desc },
        { icon: "📋", iconKey: "service_5_icon", title: servicesData.service_5_title, desc: servicesData.service_5_desc },
        { icon: "💡", iconKey: "service_6_icon", title: servicesData.service_6_title, desc: servicesData.service_6_desc },
    ].filter(s => s.title) : [];

    const showGrid = servicesData && servicesData.services_show_grid !== 'false' && servicesList.length > 0;
    const showProcess = servicesData && servicesData.services_show_process !== 'false';

    return (
        <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Header />

            {/* Hero Banner */}
            <section style={styles.heroBanner}>
                <div style={styles.heroOverlay} />
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>OUR SERVICES</h1>
                    <p style={styles.heroSubtitle}>Comprehensive Engineering Solutions</p>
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
                    {/* Services Grid */}
                    {showGrid && (
                        <section style={styles.section}>
                            <div style={styles.container}>
                                <h2 style={{ ...styles.sectionTitle, textAlign: "center" }}>WHAT WE OFFER</h2>
                                <div style={{ ...styles.titleBar, margin: "0 auto 48px auto" }} />

                                <div style={styles.servicesGrid}>
                                    {servicesList.map((service, i) => (
                                        <div key={i} style={styles.serviceCard}>
                                            {servicesData[service.iconKey] ? (
                                                <div style={styles.serviceCardHeader}>
                                                    <img src={servicesData[service.iconKey]} alt={service.title} style={styles.serviceCardImage} />
                                                </div>
                                            ) : (
                                                <div style={styles.serviceIcon}>{service.icon}</div>
                                            )}
                                            <h3 style={styles.serviceTitle}>{service.title}</h3>
                                            {service.desc && <p style={styles.serviceDesc}>{service.desc}</p>}
                                            <div style={styles.serviceBar} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {/* Process Section */}
                    {showProcess && (
                        <section style={styles.processSection}>
                            <div style={styles.container}>
                                <h2 style={{ ...styles.sectionTitle, textAlign: "center", color: "#fff" }}>OUR PROCESS</h2>
                                <div style={{ ...styles.titleBar, margin: "0 auto 48px auto", background: "rgba(255,255,255,0.5)" }} />

                                <div style={styles.processGrid}>
                                    {[
                                        { step: "01", title: servicesData.process_1_title, desc: servicesData.process_1_desc },
                                        { step: "02", title: servicesData.process_2_title, desc: servicesData.process_2_desc },
                                        { step: "03", title: servicesData.process_3_title, desc: servicesData.process_3_desc },
                                        { step: "04", title: servicesData.process_4_title, desc: servicesData.process_4_desc },
                                    ].filter(item => item.title).map((item, i) => (
                                        <div key={i} style={styles.processCard}>
                                            <div style={styles.processStep}>{item.step}</div>
                                            <h3 style={styles.processTitle}>{item.title}</h3>
                                            {item.desc && <p style={styles.processDesc}>{item.desc}</p>}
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
    container: { maxWidth: "1400px", margin: "0 auto" },
    sectionTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "32px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "4px", marginBottom: "8px",
    },
    titleBar: {
        width: "50px", height: "3px", background: "#1d8a6e",
        borderRadius: "2px", marginBottom: "28px",
    },

    /* Services Grid */
    servicesGrid: {
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px",
    },
    serviceCard: {
        background: "#f8f9fa", borderRadius: "14px", padding: "0 28px 36px 28px",
        border: "1px solid #f0f0f0", transition: "transform 0.2s, box-shadow 0.2s",
        position: "relative", overflow: "hidden",
        display: "flex", flexDirection: "column",
    },
    serviceCardHeader: {
        width: "calc(100% + 56px)",
        height: "180px",
        background: "#f1f3f5",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "24px",
        marginLeft: "-28px",
        marginRight: "-28px",
    },
    serviceCardImage: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
    },
    serviceIcon: { fontSize: "40px", marginBottom: "18px", marginTop: "36px" },
    serviceTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "17px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "2px", marginBottom: "12px",
    },
    serviceDesc: {
        fontFamily: "'Prompt', sans-serif", fontSize: "14px", color: "#666",
        lineHeight: "1.7",
    },
    serviceBar: {
        width: "40px", height: "3px", background: "#1d8a6e",
        borderRadius: "2px", marginTop: "20px", opacity: 0.4,
    },

    /* Process */
    processSection: {
        padding: "70px 10%",
        background: "linear-gradient(135deg, #1d8a6e 0%, #156b55 100%)",
    },
    processGrid: {
        display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "24px",
    },
    processCard: {
        background: "rgba(255,255,255,0.1)", borderRadius: "14px",
        padding: "32px 24px", textAlign: "center", backdropFilter: "blur(10px)",
    },
    processStep: {
        fontFamily: "'Prompt', sans-serif", fontSize: "42px", fontWeight: 700,
        color: "rgba(255,255,255,0.3)", marginBottom: "8px",
    },
    processTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "18px", fontWeight: 700,
        color: "#fff", letterSpacing: "3px", marginBottom: "12px",
    },
    processDesc: {
        fontFamily: "'Prompt', sans-serif", fontSize: "13px",
        color: "rgba(255,255,255,0.75)", lineHeight: "1.6",
    },
};
