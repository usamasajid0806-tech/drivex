import Link from "next/link";
import { VEHICLES, fmt, categoryLabel } from "@/lib/data";
import { notFound } from "next/navigation";

export default async function VehicleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const vehicle = VEHICLES.find(v => v.id === id);
  if (!vehicle) notFound();

  const STATUS_LABELS: Record<string, { label: string; color: string }> = {
    available: { label: "Available Now", color: "var(--success)" },
    rented: { label: "Currently Rented", color: "var(--warning)" },
    maintenance: { label: "Under Maintenance", color: "var(--danger)" },
  };
  const statusInfo = STATUS_LABELS[vehicle.status];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,12,16,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <Link href="/" style={{ textDecoration: "none", fontSize: 22, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>DriveX</Link>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href="/vehicles" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14 }}>← Back to Fleet</Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
        {/* BREADCRUMB */}
        <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 24 }}>
          <Link href="/" style={{ color: "var(--muted)", textDecoration: "none" }}>Home</Link>
          <span style={{ margin: "0 8px" }}>›</span>
          <Link href="/vehicles" style={{ color: "var(--muted)", textDecoration: "none" }}>Fleet</Link>
          <span style={{ margin: "0 8px" }}>›</span>
          <span style={{ color: "var(--text)" }}>{vehicle.make} {vehicle.model}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 32, alignItems: "flex-start" }}>
          {/* LEFT */}
          <div>
            {/* Main Image */}
            <div style={{ borderRadius: 16, overflow: "hidden", marginBottom: 20, height: 380, background: "var(--surface)" }}>
              <img src={vehicle.image} alt={`${vehicle.make} ${vehicle.model}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>

            {/* Title */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0, letterSpacing: "-1px" }}>{vehicle.make} {vehicle.model}</h1>
                <span style={{ background: "rgba(232,197,71,0.12)", border: "1px solid rgba(232,197,71,0.3)", color: "var(--accent)", borderRadius: 6, padding: "3px 10px", fontSize: 12, fontWeight: 700, textTransform: "uppercase" }}>
                  {categoryLabel(vehicle.category)}
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, color: "var(--muted)", fontSize: 14 }}>
                <span>⭐ {vehicle.rating} ({vehicle.reviewCount} reviews)</span>
                <span>📍 {vehicle.location}</span>
                <span style={{ color: statusInfo.color, fontWeight: 600 }}>● {statusInfo.label}</span>
              </div>
            </div>

            {/* Description */}
            <p style={{ color: "var(--muted)", lineHeight: 1.7, marginBottom: 28, fontSize: 15 }}>{vehicle.description}</p>

            {/* Specs */}
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 24, marginBottom: 24 }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, margin: "0 0 16px" }}>Specifications</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Year", value: vehicle.year.toString() },
                  { label: "Seats", value: `${vehicle.seats} passengers` },
                  { label: "Transmission", value: vehicle.transmission.charAt(0).toUpperCase() + vehicle.transmission.slice(1) },
                  { label: "Fuel Type", value: vehicle.fuelType.charAt(0).toUpperCase() + vehicle.fuelType.slice(1) },
                  { label: "Category", value: categoryLabel(vehicle.category) },
                  { label: "Pickup", value: vehicle.location },
                ].map(s => (
                  <div key={s.label} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{s.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 24 }}>
              <h3 style={{ fontWeight: 700, fontSize: 16, margin: "0 0 16px" }}>Features & Amenities</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {vehicle.features.map(f => (
                  <span key={f} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 14px", fontSize: 13, color: "var(--text)", fontWeight: 500 }}>✓ {f}</span>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — BOOKING CARD */}
          <div style={{ position: "sticky", top: 80 }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 16, padding: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <span style={{ fontSize: 36, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>{fmt(vehicle.dailyRate)}</span>
                <span style={{ color: "var(--muted)", fontSize: 15 }}> / day</span>
              </div>
              <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 20, padding: "12px 14px", background: "var(--surface2)", borderRadius: 8 }}>
                🛡️ Refundable deposit: <strong style={{ color: "var(--text)" }}>{fmt(vehicle.depositAmount)}</strong>
              </div>

              {vehicle.status === "available" ? (
                <Link href={`/booking?vehicleId=${vehicle.id}`} style={{
                  display: "block", textAlign: "center",
                  background: "var(--accent)", color: "#000", textDecoration: "none",
                  padding: "14px", borderRadius: 10, fontSize: 16, fontWeight: 700,
                  marginBottom: 14, letterSpacing: "-0.3px",
                }}>
                  Book This Vehicle →
                </Link>
              ) : (
                <div style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, textAlign: "center", color: "var(--muted)", fontSize: 14, marginBottom: 14 }}>
                  This vehicle is currently {vehicle.status}
                </div>
              )}

              <Link href="/vehicles" style={{ display: "block", textAlign: "center", color: "var(--muted)", textDecoration: "none", fontSize: 14, padding: "10px" }}>
                ← Browse other vehicles
              </Link>

              <div style={{ borderTop: "1px solid var(--border)", marginTop: 20, paddingTop: 16 }}>
                <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.6 }}>
                  ✓ Free cancellation up to 24h before pickup<br />
                  ✓ No hidden fees<br />
                  ✓ 24/7 roadside assistance
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
