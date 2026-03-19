"use client";
import { useState, useEffect } from "react";

export default function Footer() {
  const [copyright, setCopyright] = useState("");

  useEffect(() => {
    fetch("/web/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.footer_copyright) setCopyright(data.footer_copyright);
      })
      .catch((err) => console.error("Failed to fetch footer settings", err));
  }, []);

  return (
    <footer style={styles.footer}>
      {copyright}
    </footer>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  footer: {
    height: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderTop: "1px solid #e8e8e8",
    padding: "0 10%",
    textAlign: "center",
    fontSize: "13px",
    color: "#555",
    letterSpacing: "1px",
    fontFamily: "'Prompt', sans-serif",
  },
};
