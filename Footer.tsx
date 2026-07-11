import { personal } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ borderTop: "1px solid #F4C2D7", backgroundColor: "#FFF7F5", padding: "2.5rem 1.5rem" }}>
      <div style={{ maxWidth: "1152px", margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
        <p style={{ color: "#C4A0AE", fontSize: "0.8rem", textAlign: "center", width: "100%" }}>
          © {year} Siddhushree Mididoddi
        </p>
      </div>
    </footer>
  );
}
