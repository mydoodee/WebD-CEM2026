"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
    const [contact, setContact] = useState<any>({});
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("/web/api/contact")
            .then((res) => res.json())
            .then((data) => setContact(data))
            .catch((err) => console.error("Failed to fetch contact", err))
            .finally(() => setLoading(false));
    }, []);

    return (
        <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Header />

            {/* Hero Banner */}
            <section style={styles.heroBanner}>
                <div style={styles.heroOverlay} />
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>CONTACT US</h1>
                    <p style={styles.heroSubtitle}>Get in touch with our team</p>
                    <div style={styles.heroDivider} />
                </div>
            </section>

            {/* Main Content */}
            <section style={styles.mainSection}>
                <div style={styles.container}>
                    {loading ? (
                        <div style={styles.loadingBox}>
                            <div style={styles.spinner} />
                            <p style={{ color: "#999", marginTop: "16px", fontFamily: "'Prompt', sans-serif" }}>Loading...</p>
                        </div>
                    ) : (
                        <>
                            {/* Row 1: Image + Google Map (equal size) */}
                            <div style={styles.topRow}>
                                {/* Image */}
                                <div style={styles.mediaCard}>
                                    {contact.contact_image ? (
                                        <img
                                            src={contact.contact_image}
                                            alt="Contact"
                                            style={styles.mediaContent}
                                        />
                                    ) : (
                                        <div style={styles.placeholder}>
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                                <circle cx="8.5" cy="8.5" r="1.5" />
                                                <polyline points="21 15 16 10 5 21" />
                                            </svg>
                                        </div>
                                    )}
                                </div>

                                {/* Google Map */}
                                <div style={styles.mediaCard}>
                                    {contact.contact_google_map ? (
                                        <iframe
                                            src={contact.contact_google_map}
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0, display: "block" }}
                                            allowFullScreen
                                            loading="lazy"
                                        />
                                    ) : (
                                        <div style={styles.placeholder}>
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                <circle cx="12" cy="10" r="3" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Row 2: Contact Info Cards (horizontal, centered) */}
                            <div style={styles.infoRow}>
                                {contact.contact_email && (
                                    <div style={styles.infoCard}>
                                        <div style={styles.infoIconCircle}>
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d8a6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                                <polyline points="22,6 12,13 2,6" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p style={styles.infoLabel}>EMAIL</p>
                                            <a href={`mailto:${contact.contact_email}`} style={styles.infoValue}>
                                                {contact.contact_email}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {contact.contact_phone && (
                                    <div style={styles.infoCard}>
                                        <div style={styles.infoIconCircle}>
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d8a6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p style={styles.infoLabel}>PHONE</p>
                                            <a href={`tel:${contact.contact_phone}`} style={styles.infoValue}>
                                                {contact.contact_phone}
                                            </a>
                                        </div>
                                    </div>
                                )}

                                {contact.contact_address && (
                                    <div style={styles.infoCard}>
                                        <div style={styles.infoIconCircle}>
                                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d8a6e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                                <circle cx="12" cy="10" r="3" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p style={styles.infoLabel}>ADDRESS</p>
                                            <p style={styles.infoValue}>{contact.contact_address}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </section>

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
    /* ── Hero Banner ───────────────────── */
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
        position: "relative",
        zIndex: 1,
        textAlign: "center",
        animation: "fadeUp 0.8s ease-out",
    },
    heroTitle: {
        fontFamily: "'Prompt', sans-serif",
        fontSize: "44px",
        fontWeight: 700,
        color: "#fff",
        letterSpacing: "6px",
        marginBottom: "6px",
    },
    heroSubtitle: {
        fontFamily: "'Prompt', sans-serif",
        fontSize: "15px",
        fontWeight: 400,
        color: "rgba(255,255,255,0.8)",
        letterSpacing: "3px",
        textTransform: "uppercase",
    },
    heroDivider: {
        width: "50px",
        height: "3px",
        background: "rgba(255,255,255,0.5)",
        margin: "12px auto 0",
        borderRadius: "2px",
    },

    /* ── Main Section ──────────────────── */
    mainSection: {
        flex: 1,
        background: "#f8f9fa",
        padding: "40px 10% 60px 10%",
    },
    container: {
        maxWidth: "1400px",
        margin: "0 auto",
    },
    loadingBox: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "300px",
    },
    spinner: {
        width: "40px",
        height: "40px",
        border: "3px solid #e8e8e8",
        borderTop: "3px solid #1d8a6e",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
    },

    /* ── Top Row: Image + Map ─────────── */
    topRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "24px",
        animation: "fadeUp 0.6s ease-out",
    },
    mediaCard: {
        background: "#fff",
        borderRadius: "14px",
        overflow: "hidden",
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        border: "1px solid #f0f0f0",
        height: "350px",
    },
    mediaContent: {
        width: "100%",
        height: "100%",
        objectFit: "cover",
        display: "block",
    },
    placeholder: {
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafafa",
    },

    /* ── Info Row: Email, Phone, Address ─ */
    infoRow: {
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        marginTop: "28px",
        flexWrap: "wrap" as any,
        animation: "fadeUp 0.8s ease-out",
    },
    infoCard: {
        background: "#fff",
        borderRadius: "12px",
        padding: "20px 28px",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
        border: "1px solid #f0f0f0",
        flex: "1 1 0",
        maxWidth: "380px",
        minWidth: "240px",
    },
    infoIconCircle: {
        width: "44px",
        height: "44px",
        borderRadius: "50%",
        background: "rgba(29,138,110,0.08)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
    },
    infoLabel: {
        fontFamily: "'Prompt', sans-serif",
        fontSize: "12px",
        fontWeight: 700,
        color: "#1d8a6e",
        letterSpacing: "2px",
        marginBottom: "2px",
    },
    infoValue: {
        fontFamily: "'Prompt', sans-serif",
        fontSize: "14px",
        color: "#444",
        textDecoration: "none",
        lineHeight: "1.4",
    },
};
