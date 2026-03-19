"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [navLinks, setNavLinks] = useState<{ label: string; href: string }[]>([]);
  const [siteName, setSiteName] = useState("");
  const [siteLogo, setSiteLogo] = useState("");
  const [active, setActive] = useState("HOME");

  useEffect(() => {
    // Fetch Menus
    fetch("/web/api/menus")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setNavLinks(data);
        }
      })
      .catch((err) => console.error("Failed to fetch menus", err));

    // Fetch Site Settings
    const fetchSettings = async () => {
      try {
        const res = await fetch("/web/api/settings");
        const data = await res.json();
        if (data.site_name) setSiteName(data.site_name);
        if (data.logo_url) setSiteLogo(data.logo_url);
      } catch (err) {
        console.error("Failed to fetch settings", err);
      }
    };

    fetchSettings();
  }, []);

  return (
    <header style={styles.header}>
      {/* Logo */}
      <Link href="/" style={styles.logo}>
        <div style={styles.logoIcon}>
          {siteLogo ? (
            <img src={siteLogo} alt={siteName} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          ) : (
            <svg viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg" width="52" height="52">
              <path d="M4 4 H24 Q40 4 40 26 Q40 48 24 48 H4 Z" fill="none" stroke="#1d8a6e" strokeWidth="4" />
              <path d="M4 4 H20 Q34 4 34 26 Q34 48 20 48 H4" fill="#1d8a6e" opacity="0.15" />
              <rect x="30" y="30" width="20" height="18" fill="#1d8a6e" rx="1" />
              <text x="40" y="43" fontFamily="Arial" fontSize="7" fontWeight="bold" fill="white" textAnchor="middle">CEM</text>
            </svg>
          )}
        </div>
        <span style={styles.logoText}>{siteName}</span>
      </Link>

      {/* Nav */}
      <nav style={styles.nav}>
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            style={{
              ...styles.navLink,
              color: active === link.label ? "#1d8a6e" : "#555",
              borderBottom: active === link.label ? "2px solid #1d8a6e" : "2px solid transparent",
            }}
            onClick={() => setActive(link.label)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 10%",
    height: "100px",
    background: "#fff",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    textDecoration: "none",
  },
  logoIcon: { width: "52px", height: "52px" },
  logoText: {
    fontFamily: "'Prompt', sans-serif",
    fontSize: "22px",
    fontWeight: 600,
    color: "#444",
    letterSpacing: "1px",
    textTransform: "uppercase",
  },
  nav: {
    display: "flex",
    gap: "32px",
  },
  navLink: {
    fontFamily: "'Prompt', sans-serif",
    fontSize: "13px",
    fontWeight: 500,
    letterSpacing: "1.5px",
    textTransform: "uppercase",
    textDecoration: "none",
    padding: "4px 0",
    transition: "color .2s, border-color .2s",
  },
};
