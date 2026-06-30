"use client";
import Link from "next/link";
import { VEHICLES, fmt, categoryLabel } from "@/lib/data";
import type { VehicleCategory } from "@/lib/data";

const CATEGORY_ICONS: Record<VehicleCategory, string> = {
  economy: "⚡",
  suv: "🏔️",
  luxury: "💎",
  van: "🚐",
  sports: "🏎️",
};

const STATS = [
  { value: "500+", label: "Vehicles Available" },
  { value: "12k+", label: "Happy Customers" },
  { value: "15", label: "Pickup Locations" },
  { value: "24/7", label: "Support" },
];

const REVIEWS = [
  { name: "Alex M.", rating: 5, text: "Booked the BMW 5 Series for a business trip — flawless experience from pickup to drop-off.", vehicle: "BMW 5 Series" },
  { name: "Priya S.", rating: 5, text: "The Tesla Model 3 was immaculate. Booking took 3 minutes. Will never use another rental service.", vehicle: "Tesla Model 3" },
  { name: "David K.", rating: 4, text: "Ford Explorer was perfect for our family road trip. Seven seats and massive boot space.", vehicle: "Ford Explorer" },
];

export default function Home() {
  const featuredVehicles = VEHICLES.filter(v => v.status === "available").slice(0, 4);
  const categories: VehicleCategory[] = ["economy", "suv", "luxury", "sports", "van"];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* NAV */}
      <nav style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(10,12,16,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--border)",
        padding: "0 24px", display: "flex", alignItems: "center",
        justifyContent: "space-between", height: 64,
      }}>
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 24, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>DriveX</span>
        </Link>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <Link href="/vehicles" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14, fontWeight: 500, borderRadius: 8, transition: "color .2s" }}>Browse</Link>
          <Link href="/dashboard" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14, fontWeight: 500, borderRadius: 8 }}>My Bookings</Link>
          <Link href="/admin" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14, fontWeight: 500, borderRadius: 8 }}>Admin</Link>
          <Link href="/vehicles" style={{
            background: "var(--accent)", color: "#000", textDecoration: "none",
            padding: "8px 20px", borderRadius: 8, fontSize: 14, fontWeight: 700,
          }}>Rent Now</Link>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ padding: "80px 24px 64px", textAlign: "center", maxWidth: 860, margin: "0 auto" }}>
        <div style={{ display: "inline-block", background: "rgba(232,197,71,0.12)", border: "1px solid rgba(232,197,71,0.3)", borderRadius: 100, padding: "6px 16px", fontSize: 13, color: "var(--accent)", fontWeight: 600, marginBottom: 24 }}>
          ✦ Free cancellation on all bookings
        </div>
        <h1 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-2px", margin: "0 0 20px", color: "var(--text)" }}>
          Every journey deserves<br />
          <span style={{ color: "var(--accent)" }}>the right vehicle.</span>
        </h1>
        <p style={{ fontSize: 18, color: "var(--muted)", maxWidth: 520, margin: "0 auto 40px", lineHeight: 1.6 }}>
          Economy to exotic. Daily rates, zero surprises. Pick up today and drive tomorrow.
        </p>

        {/* SEARCH BOX */}
        <div style={{
          background: "var(--surface)", border: "1px solid var(--border)",
          borderRadius: 16, padding: "20px 24px",
          display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap",
          textAlign: "left", maxWidth: 720, margin: "0 auto",
          boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
        }}>
          <div style={{ flex: "1 1 180px" }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Category</label>
            <select id="heroCategory" style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 14 }}>
              <option value="">All Types</option>
              {categories.map(c => <option key={c} value={c}>{categoryLabel(c)}</option>)}
            </select>
          </div>
          <div style={{ flex: "1 1 160px" }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Pick-up Date</label>
            <input type="date" style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 14, colorScheme: "dark" }} />
          </div>
          <div style={{ flex: "1 1 160px" }}>
            <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Drop-off Date</label>
            <input type="date" style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 14, colorScheme: "dark" }} />
          </div>
          <Link href="/vehicles" style={{
            background: "var(--accent)", color: "#000", textDecoration: "none",
            padding: "11px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700,
            whiteSpace: "nowrap", flexShrink: 0,
          }}>Search Vehicles →</Link>
        </div>
      </section>

      {/* STATS */}
      <section style={{ maxWidth: 900, margin: "0 auto 80px", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 1, background: "var(--border)", borderRadius: 16, overflow: "hidden" }}>
          {STATS.map(s => (
            <div key={s.label} style={{ background: "var(--surface)", padding: "28px 24px", textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginTop: 4, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section style={{ maxWidth: 1100, margin: "0 auto 80px", padding: "0 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, letterSpacing: "-0.5px" }}>Browse by Type</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {categories.map(cat => {
            const count = VEHICLES.filter(v => v.category === cat && v.status === "available").length;
            return (
              <Link key={cat} href={`/vehicles?category=${cat}`} style={{ textDecoration: "none" }}>
                <div style={{
                  background: "var(--surface)", border: "1px solid var(--border)",
                  borderRadius: 12, padding: "16px 24px",
                  display: "flex", alignItems: "center", gap: 12,
                  cursor: "pointer", transition: "border-color .2s",
                }}>
                  <span style={{ fontSize: 24 }}>{CATEGORY_ICONS[cat]}</span>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{categoryLabel(cat)}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{count} available</div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED VEHICLES */}
      <section style={{ maxWidth: 1100, margin: "0 auto 80px", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 28 }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, letterSpacing: "-0.5px", margin: 0 }}>Featured Vehicles</h2>
          <Link href="/vehicles" style={{ color: "var(--accent)", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>View all →</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 20 }}>
          {featuredVehicles.map(v => (
            <Link key={v.id} href={`/vehicles/${v.id}`} style={{ textDecoration: "none" }}>
              <div style={{
                background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16,
                overflow: "hidden", transition: "border-color .2s, transform .2s",
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--accent)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; }}
              >
                <div style={{ position: "relative", height: 180, overflow: "hidden" }}>
                  <img src={v.image} alt={`${v.make} ${v.model}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div style={{ position: "absolute", top: 12, left: 12, background: "rgba(10,12,16,0.85)", backdropFilter: "blur(8px)", borderRadius: 6, padding: "4px 10px", fontSize: 11, fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                    {categoryLabel(v.category)}
                  </div>
                </div>
                <div style={{ padding: "16px 20px" }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{v.make} {v.model}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>{v.year} · {v.seats} seats · {v.transmission}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <span style={{ fontSize: 20, fontWeight: 800, color: "var(--accent)" }}>{fmt(v.dailyRate)}</span>
                      <span style={{ fontSize: 12, color: "var(--muted)" }}>/day</span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>⭐ {v.rating} ({v.reviewCount})</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{ maxWidth: 1100, margin: "0 auto 80px", padding: "0 24px" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 28, letterSpacing: "-0.5px" }}>What Customers Say</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
          {REVIEWS.map((r, i) => (
            <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "24px" }}>
              <div style={{ fontSize: 16, marginBottom: 12 }}>{"⭐".repeat(r.rating)}</div>
              <p style={{ color: "var(--text)", fontSize: 14, lineHeight: 1.65, margin: "0 0 16px" }}>&ldquo;{r.text}&rdquo;</p>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: 14, display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                <span style={{ fontWeight: 600 }}>{r.name}</span>
                <span style={{ color: "var(--muted)" }}>{r.vehicle}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ maxWidth: 800, margin: "0 auto 80px", padding: "0 24px", textAlign: "center" }}>
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: "48px 32px" }}>
          <h2 style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-1px", margin: "0 0 12px" }}>Ready to hit the road?</h2>
          <p style={{ color: "var(--muted)", marginBottom: 28, fontSize: 16 }}>Browse our full fleet and lock in your dates in under 3 minutes.</p>
          <Link href="/vehicles" style={{
            display: "inline-block", background: "var(--accent)", color: "#000",
            textDecoration: "none", padding: "14px 36px", borderRadius: 10,
            fontSize: 16, fontWeight: 700, letterSpacing: "-0.3px",
          }}>Browse All Vehicles →</Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 24px", textAlign: "center", color: "var(--muted)", fontSize: 13 }}>
        <div style={{ marginBottom: 8, fontWeight: 700, color: "var(--accent)", fontSize: 16, letterSpacing: "-0.5px" }}>DriveX</div>
        <div>© 2026 DriveX Vehicle Rental. Built with Next.js · Deployable on Vercel.</div>
        <div style={{ marginTop: 16, display: "flex", gap: 24, justifyContent: "center" }}>
          <Link href="/vehicles" style={{ color: "var(--muted)", textDecoration: "none" }}>Browse Fleet</Link>
          <Link href="/dashboard" style={{ color: "var(--muted)", textDecoration: "none" }}>My Bookings</Link>
          <Link href="/admin" style={{ color: "var(--muted)", textDecoration: "none" }}>Admin Panel</Link>
        </div>
      </footer>
    </div>
  );
}
