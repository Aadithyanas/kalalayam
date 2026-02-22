"use client";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #0d0800 0%, #050300 100%)",
        fontFamily: "'Georgia', serif",
        borderTop: "1px solid rgba(200,135,10,0.25)",
      }}
    >
      {/* Top divider ornament */}
      <div style={{ textAlign: "center", padding: "32px 24px 0" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "80px", height: "1px", background: "linear-gradient(90deg, transparent, #c8870a)" }} />
          <span style={{ color: "#c8870a", fontSize: "20px" }}>🌸</span>
          <div style={{ width: "80px", height: "1px", background: "linear-gradient(90deg, #c8870a, transparent)" }} />
        </div>
      </div>

      {/* Main footer body */}
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "48px 24px 40px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "48px",
          alignItems: "start",
        }}
      >
        {/* Brand column */}
        <div>
          <h2
            style={{
              fontSize: "1.8rem",
              fontWeight: 800,
              background: "linear-gradient(90deg, #f5c020, #e8821a)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              marginBottom: "8px",
              letterSpacing: "0.02em",
            }}
          >
            Kalalayam
          </h2>
          <p
            style={{
              color: "rgba(200,135,10,0.6)",
              fontSize: "0.78rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            കേരളത്തിന്റെ കലാ പൈതൃകം
          </p>
          <p style={{ color: "rgba(200,160,80,0.65)", fontSize: "0.9rem", lineHeight: 1.8, fontStyle: "italic" }}>
            Where classical art, cinematic vision, and Kerala's rich cultural heritage converge.
          </p>

          {/* Social icons row */}
          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            {[
              { icon: "▶", label: "YouTube" },
              { icon: "📷", label: "Instagram" },
              { icon: "✉", label: "Email" },
            ].map((s) => (
              <button
                key={s.label}
                title={s.label}
                style={{
                  width: "38px",
                  height: "38px",
                  borderRadius: "50%",
                  border: "1px solid rgba(200,135,10,0.35)",
                  background: "rgba(200,135,10,0.08)",
                  color: "#c8870a",
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "all 0.25s",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(200,135,10,0.25)";
                  (e.currentTarget as HTMLElement).style.borderColor = "#c8870a";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background = "rgba(200,135,10,0.08)";
                  (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,135,10,0.35)";
                }}
              >
                {s.icon}
              </button>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4
            style={{
              color: "#f5c020",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "20px",
              borderBottom: "1px solid rgba(200,135,10,0.2)",
              paddingBottom: "10px",
            }}
          >
            Explore
          </h4>
          {["Home", "Gallery", "Classical Art", "About", "Contact"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                display: "block",
                color: "rgba(200,160,80,0.65)",
                fontSize: "0.92rem",
                marginBottom: "12px",
                textDecoration: "none",
                transition: "color 0.2s, paddingLeft 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = "#f5c020";
                (e.target as HTMLElement).style.paddingLeft = "6px";
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = "rgba(200,160,80,0.65)";
                (e.target as HTMLElement).style.paddingLeft = "0";
              }}
            >
              → {link}
            </a>
          ))}
        </div>

        {/* Contact — Kalayalam style */}
        <div>
          <h4
            style={{
              color: "#f5c020",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "20px",
              borderBottom: "1px solid rgba(200,135,10,0.2)",
              paddingBottom: "10px",
            }}
          >
            Contact Us
          </h4>

          {/* Address block — Kerala style */}
          <div style={{ marginBottom: "16px" }}>
            <p style={{ color: "#c8870a", fontSize: "0.78rem", letterSpacing: "0.12em", marginBottom: "4px", textTransform: "uppercase" }}>📍 Studio Address</p>
            <p style={{ color: "rgba(200,160,80,0.7)", fontSize: "0.9rem", lineHeight: 1.7 }}>
              Kalalayam Art Studio<br />
              vedivecham kovil Junction, tvm<br />
              Kerala — 682 017, India
            </p>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <p style={{ color: "#c8870a", fontSize: "0.78rem", letterSpacing: "0.12em", marginBottom: "4px", textTransform: "uppercase" }}>📞 Phone</p>
            <a href="tel:+914842000000" style={{ color: "rgba(200,160,80,0.7)", fontSize: "0.9rem", textDecoration: "none" }}>
              +91 484 200 0000
            </a>
          </div>

          <div style={{ marginBottom: "20px" }}>
            <p style={{ color: "#c8870a", fontSize: "0.78rem", letterSpacing: "0.12em", marginBottom: "4px", textTransform: "uppercase" }}>✉ Email</p>
            <a href="mailto:hello@tonescenimas.art" style={{ color: "rgba(200,160,80,0.7)", fontSize: "0.9rem", textDecoration: "none" }}>
              hello@kalalayam.art
            </a>
          </div>

          {/* Enquiry button */}
          <a
            href="mailto:hello@tonescenimas.art"
            style={{
              display: "inline-block",
              padding: "10px 24px",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #c8870a, #e63946)",
              color: "white",
              fontSize: "0.85rem",
              fontWeight: 700,
              letterSpacing: "0.08em",
              textDecoration: "none",
              boxShadow: "0 0 20px rgba(200,135,10,0.3)",
              transition: "box-shadow 0.3s, transform 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 35px rgba(200,135,10,0.6)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1.04)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.boxShadow = "0 0 20px rgba(200,135,10,0.3)";
              (e.currentTarget as HTMLElement).style.transform = "scale(1)";
            }}
          >
            🌺 Send Enquiry
          </a>
        </div>

        {/* Featured video embed */}
       
        <p style={{ color: "rgba(200,135,10,0.4)", fontSize: "0.8rem", letterSpacing: "0.08em" }}>
          © 2026 ToneScenimas · All rights reserved
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ color: "rgba(200,135,10,0.3)", fontSize: "0.75rem" }}>Made with</span>
          <span style={{ fontSize: "14px" }}>🌺</span>
          <span style={{ color: "rgba(200,135,10,0.3)", fontSize: "0.75rem" }}>in Kerala</span>
        </div>
      </div>
    </footer>
  );
}