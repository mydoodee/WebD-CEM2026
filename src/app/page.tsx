"use client";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import HeroPanels from "@/components/HeroPanels";
import Footer from "@/components/Footer";

export default function Home() {
  const [heroData, setHeroData] = useState<any>({ title: '', subtitle: '' });

  useEffect(() => {
    fetch("/web/api/hero")
      .then(res => res.json())
      .then(data => {
        if (data.title || data.subtitle) {
          setHeroData(data);
        }
      })
      .catch(err => console.error("Home hero fetch error", err));
  }, []);

  return (
    <main className="flex flex-col min-h-screen">
      <Header />

      {/* Dynamic Hero Text Section */}
      {(heroData.title || heroData.subtitle) && (
        <div style={styles.heroTextSection}>
          <div style={styles.container}>
            {heroData.title && <h1 style={styles.title}>{heroData.title}</h1>}
            {heroData.subtitle && <p style={styles.subtitle}>{heroData.subtitle}</p>}
          </div>
        </div>
      )}

      <HeroPanels />
      <Footer />
    </main>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  heroTextSection: {
    background: "#fff",
    padding: "40px 10% 20px 10%",
    textAlign: "left",
  },
  container: {
    maxWidth: "1400px",
    margin: "0",
  },
  title: {
    fontFamily: "'Prompt', sans-serif",
    fontSize: "48px",
    fontWeight: 700,
    color: "#1d8a6e",
    marginBottom: "8px",
    lineHeight: "1.1",
    textTransform: "uppercase",
  },
  subtitle: {
    fontFamily: "'Prompt', sans-serif",
    fontSize: "18px",
    fontWeight: 400,
    color: "#666",
    letterSpacing: "2px",
    textTransform: "uppercase",
  }
};
