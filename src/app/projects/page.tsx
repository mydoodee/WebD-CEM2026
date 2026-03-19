"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Project {
    id: number;
    title: string;
    category: string;
    image_url: string;
    description: string;
}

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState("ALL");

    useEffect(() => {
        fetch("/web/api/projects")
            .then((res) => res.json())
            .then((data) => {
                if (Array.isArray(data)) setProjects(data);
            })
            .catch((err) => console.error("Failed to fetch projects", err))
            .finally(() => setLoading(false));
    }, []);

    // Build category list from data
    const categories = ["ALL", ...Array.from(new Set(projects.map((p) => p.category)))];
    const filtered = activeFilter === "ALL" ? projects : projects.filter((p) => p.category === activeFilter);

    return (
        <main style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            <Header />

            {/* Hero Banner */}
            <section style={styles.heroBanner}>
                <div style={styles.heroOverlay} />
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>PROJECT REFERENCE</h1>
                    <p style={styles.heroSubtitle}>Our Portfolio of Work</p>
                    <div style={styles.heroDivider} />
                </div>
            </section>

            {/* Filter + Projects */}
            <section style={styles.section}>
                <div style={styles.container}>
                    <h2 style={{ ...styles.sectionTitle, textAlign: "center" }}>OUR PROJECTS</h2>
                    <div style={{ ...styles.titleBar, margin: "0 auto 20px auto" }} />

                    {/* Category Filter */}
                    {categories.length > 2 && (
                        <div style={styles.filterRow}>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveFilter(cat)}
                                    style={{
                                        ...styles.filterBtn,
                                        background: activeFilter === cat ? "#1d8a6e" : "transparent",
                                        color: activeFilter === cat ? "#fff" : "#666",
                                        border: activeFilter === cat ? "1px solid #1d8a6e" : "1px solid #ddd",
                                    }}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    )}

                    {loading ? (
                        <div style={{ textAlign: "center", padding: "60px 0", color: "#999" }}>Loading projects...</div>
                    ) : filtered.length === 0 ? (
                        <div style={{ textAlign: "center", padding: "60px 0", color: "#999" }}>
                            No projects available yet.
                        </div>
                    ) : (
                        <div style={styles.projectsGrid}>
                            {filtered.map((project, i) => (
                                <div key={project.id} style={{ ...styles.projectCard, animationDelay: `${i * 0.08}s` }}>
                                    <div style={styles.cardImageWrapper}>
                                        {project.image_url ? (
                                            <img
                                                src={project.image_url}
                                                alt={project.title}
                                                style={styles.cardImage}
                                            />
                                        ) : (
                                            <div style={styles.cardPlaceholder}>
                                                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
                                                    <rect x="3" y="3" width="18" height="18" rx="2" />
                                                    <circle cx="8.5" cy="8.5" r="1.5" />
                                                    <path d="M21 15l-5-5L5 21" />
                                                </svg>
                                            </div>
                                        )}
                                        <div style={styles.categoryBadge}>{project.category}</div>
                                    </div>
                                    <div style={styles.cardBody}>
                                        <h3 style={styles.cardTitle}>{project.title}</h3>
                                        {project.description && (
                                            <p style={styles.cardDesc}>{project.description}</p>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            <Footer />

            <style jsx>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to   { opacity: 1; transform: translateY(0); }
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

    section: { padding: "70px 10%", background: "#fff", flex: 1 },
    container: { maxWidth: "1400px", margin: "0 auto" },
    sectionTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "32px", fontWeight: 700,
        color: "#1d8a6e", letterSpacing: "4px", marginBottom: "8px",
    },
    titleBar: {
        width: "50px", height: "3px", background: "#1d8a6e",
        borderRadius: "2px", marginBottom: "28px",
    },

    /* Filter */
    filterRow: {
        display: "flex", flexWrap: "wrap", gap: "10px", justifyContent: "center",
        marginBottom: "40px",
    },
    filterBtn: {
        fontFamily: "'Prompt', sans-serif", fontSize: "13px", fontWeight: 600,
        letterSpacing: "1.5px", textTransform: "uppercase",
        padding: "8px 20px", borderRadius: "50px", cursor: "pointer",
        transition: "all 0.2s",
    },

    /* Projects Grid */
    projectsGrid: {
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "28px",
    },
    projectCard: {
        background: "#fff", borderRadius: "14px",
        border: "1px solid #f0f0f0", boxShadow: "0 4px 16px rgba(0,0,0,0.04)",
        overflow: "hidden", transition: "transform 0.25s, box-shadow 0.25s",
        animation: "fadeUp 0.6s ease-out both",
        cursor: "default",
    },
    cardImageWrapper: {
        position: "relative", width: "100%", height: "220px",
        background: "#f5f5f5", overflow: "hidden",
    },
    cardImage: {
        width: "100%", height: "100%", objectFit: "cover",
        transition: "transform 0.4s", display: "block",
    },
    cardPlaceholder: {
        width: "100%", height: "100%", display: "flex",
        alignItems: "center", justifyContent: "center", background: "#f0f0f0",
    },
    categoryBadge: {
        position: "absolute", top: "12px", left: "12px",
        background: "rgba(29,138,110,0.9)", color: "#fff",
        fontFamily: "'Prompt', sans-serif", fontSize: "11px", fontWeight: 600,
        letterSpacing: "1.5px", textTransform: "uppercase",
        padding: "4px 12px", borderRadius: "50px",
    },
    cardBody: {
        padding: "20px 24px 24px",
    },
    cardTitle: {
        fontFamily: "'Prompt', sans-serif", fontSize: "18px", fontWeight: 700,
        color: "#333", letterSpacing: "1px", marginBottom: "8px",
    },
    cardDesc: {
        fontFamily: "'Prompt', sans-serif", fontSize: "14px", color: "#777",
        lineHeight: "1.6",
        display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical",
        overflow: "hidden",
    },
};
