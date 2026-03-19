import { useState, useEffect } from "react";
import Link from "next/link";

interface PanelData {
  id: number;
  label: string;
  href: string;
  image: string;
  linkActive: boolean;
}

const defaultGradients = [
  "linear-gradient(135deg, #2a3520 0%, #1a2510 100%)",
  "linear-gradient(160deg, #1a1a1a 0%, #2a2a2a 100%)",
  "linear-gradient(135deg, #1a1f1a 0%, #1a2e1a 100%)",
  "linear-gradient(135deg, #1a1a1e 0%, #22222a 100%)"
];

const defaultLabels = ["ARCHITECT", "CIVIL", "BIM", "CONTACT"];
const defaultLinks = ["/architect", "/civil", "/bim", "/contact"];

export default function HeroPanels() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [panels, setPanels] = useState<PanelData[]>([]);
  const [loading, setLoading] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    fetch("/web/api/hero")
      .then((res) => res.json())
      .then((data) => {
        const urls = (data.image_urls || "").split(";");
        const labels = (data.image_labels || "").split(";");
        const links = (data.image_links || "").split(";");
        const status = (data.image_link_status || "1;1;1;1").split(";");

        const dynamicPanels = [0, 1, 2, 3].map((i) => ({
          id: i,
          label: labels[i] || defaultLabels[i],
          href: links[i] || defaultLinks[i],
          image: urls[i] || "",
          linkActive: status[i] !== "0",
        }));
        setPanels(dynamicPanels);
      })
      .catch((err) => console.error("Hero fetch error", err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ minHeight: '600px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading Hero...</div>;

  return (
    <section style={styles.heroSection}>
      <div style={styles.gridContainer}>
        {panels.map((panel, idx) => {
          const isHovered = hoveredId === panel.id;
          
          const panelContent = (
            <>
              {/* Background */}
              <div
                style={{
                  ...styles.panelBg,
                  backgroundImage: panel.image ? `url(${panel.image})` : defaultGradients[idx],
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: `center calc(50% + ${scrollY * 0.15}px)`,
                  transform: isHovered ? "scale(1.06)" : "scale(1)",
                }}
              />

              {/* Dark overlay */}
              <div
                style={{
                  ...styles.overlay,
                  background: isHovered
                    ? "linear-gradient(to bottom, rgba(29,138,110,0.2) 0%, rgba(29,138,110,0.6) 100%)"
                    : "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.5) 100%)",
                }}
              />

              {/* Label */}
              <div style={styles.labelWrap}>
                <span
                  style={{
                    ...styles.label,
                    letterSpacing: isHovered ? "6px" : "3px",
                  }}
                >
                  {panel.label}
                </span>
              </div>
            </>
          );

          const styleProps = {
            ...styles.panel,
            flex: isHovered ? 1.5 : 1,
            animationDelay: `${idx * 0.1}s`,
            cursor: panel.linkActive ? "pointer" : "default",
          };

          if (panel.linkActive) {
            return (
              <Link
                key={panel.id}
                href={panel.href}
                style={{...styleProps, display: 'block'}}
                onMouseEnter={() => setHoveredId(panel.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {panelContent}
              </Link>
            );
          }

          return (
            <div
              key={panel.id}
              style={styleProps}
              onMouseEnter={() => setHoveredId(panel.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {panelContent}
            </div>
          );
        })}
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  heroSection: {
    padding: "0 10%", /* Match the padding of other sections */
    background: "#fff", /* Adjust as needed */
    paddingBottom: "40px", /* Reduced space under the image */
  },
  gridContainer: {
    display: "flex",
    height: "calc(100vh - 200px)", /* Taller height, allowing it to stretch down to the remaining space */
    minHeight: "450px", /* Ensure it doesn't get too squished on small screens */
    maxWidth: "1400px", /* Match the container size of other pages */
    width: "100%",
    margin: "0 auto",
    borderRadius: "20px", /* Rounded corners since it's boxed */
    overflow: "hidden", /* Clip corners for the child panels */
    boxShadow: "0 15px 50px rgba(0,0,0,0.1)", /* Small shadow to lift it off the page */
  },
  panel: {
    position: "relative",
    overflow: "hidden",
    cursor: "pointer",
    textDecoration: "none",
    borderLeft: "2px solid #fff", /* Make the divider slightly thicker and white */
    animation: "fadeUp .7s ease both",
    transition: "flex 0.6s cubic-bezier(0.25, 1, 0.5, 1)", /* Smooth expanding animation */
  },
  panelBg: {
    position: "absolute",
    inset: 0,
    transition: "transform .6s ease",
    zIndex: 0,
  },
  overlay: {
    position: "absolute",
    inset: 0,
    zIndex: 1,
    transition: "background .4s",
  },
  labelWrap: {
    position: "absolute",
    inset: 0,
    zIndex: 2,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: "'Prompt', sans-serif",
    fontSize: "30px",
    fontWeight: 700,
    color: "#fff",
    textTransform: "uppercase",
    textShadow: "0 2px 12px rgba(0,0,0,.5)",
    transition: "letter-spacing .3s",
  },
};
