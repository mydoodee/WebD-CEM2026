"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function CustomPage({ params }: { params: { slug: string } }) {
    const [page, setPage] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetch(`/web/api/pages/${params.slug}`)
            .then((res) => {
                if (!res.ok) throw new Error("Page not found");
                return res.json();
            })
            .then((data) => {
                setPage(data);
            })
            .catch((err) => {
                setError(err.message);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [params.slug]);

    if (loading) {
        return (
            <main className="flex flex-col min-h-screen">
                <Header />
                <div className="flex-1 flex items-center justify-center">
                    <p className="text-gray-500">Loading...</p>
                </div>
                <Footer />
            </main>
        );
    }

    if (error || !page) {
        return (
            <main className="flex flex-col min-h-screen">
                <Header />
                <div className="flex-1 flex flex-col items-center justify-center p-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">404</h1>
                    <p className="text-gray-500">{error || "Page not found"}</p>
                    <a href="/" className="mt-4 text-emerald-600 hover:underline">Back to Home</a>
                </div>
                <Footer />
            </main>
        );
    }

    return (
        <main className="flex flex-col min-h-screen">
            <Header />
            <div className="flex-1" style={styles.contentSection}>
                <div style={styles.container}>
                    <h1 style={styles.title}>
                        {page.title}
                    </h1>
                    <div
                        className="prose prose-emerald max-w-none text-gray-700"
                        style={styles.contentBody}
                        dangerouslySetInnerHTML={{ __html: page.content }}
                    />
                </div>
            </div>
            <Footer />
        </main>
    );
}

const styles: { [key: string]: React.CSSProperties } = {
    contentSection: {
        background: "#fff",
        padding: "60px 10% 40px 10%",
        textAlign: "left",
    },
    container: {
        maxWidth: "1400px",
        margin: "0",
    },
    title: {
        fontFamily: "'Prompt', sans-serif",
        fontSize: "42px",
        fontWeight: 700,
        color: "#1d8a6e",
        marginBottom: "30px",
        lineHeight: "1.1",
        textTransform: "uppercase",
        borderBottom: "1px solid #f0f0f0",
        paddingBottom: "15px",
    },
    contentBody: {
        fontFamily: "'Prompt', sans-serif",
        lineHeight: "1.6",
        fontSize: "17px",
    }
};
