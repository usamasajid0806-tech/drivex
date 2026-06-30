"use client";
import { useState } from "react";
import Link from "next/link";
import { BOOKINGS, VEHICLES, fmt, getVehicle } from "@/lib/data";
import type { BookingStatus } from "@/lib/data";

const STATUS_CONFIG: Record<BookingStatus, { color: string; bg: string; label: string }> = {
  confirmed: { color: "#60a5fa", bg: "rgba(96,165,250,0.12)", label: "Confirmed" },
  active: { color: "var(--success)", bg: "rgba(34,197,94,0.12)", label: "Active" },
  completed: { color: "var(--muted)", bg: "rgba(122,131,154,0.12)", label: "Completed" },
  cancelled: { color: "var(--danger)", bg: "rgba(239,68,68,0.12)", label: "Cancelled" },
};

export default function DashboardPage() {
  const [filter, setFilter] = useState<BookingStatus | "all">("all");

  const bookings = BOOKINGS.filter(b => filter === "all" || b.status === filter);
  const activeCount = BOOKINGS.filter(b => b.status === "active").length;
  const upcomingCount = BOOKINGS.filter(b => b.status === "confirmed").length;
  const totalSpent = BOOKINGS.filter(b => b.status !== "cancelled").reduce((s, b) => s + b.totalPrice, 0);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,12,16,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <Link href="/" style={{ textDecoration: "none", fontSize: 22, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>DriveX</Link>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href="/vehicles" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14 }}>Browse Fleet</Link>
          <Link href="/admin" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14 }}>Admin</Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "40px 24px" }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>My Bookings</h1>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>Manage and track all your vehicle rentals</p>

        {/* STATS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 32 }}>
          {[
            { label: "Active Rentals", value: activeCount, icon: "🚗", color: "var(--success)" },
            { label: "Upcoming", value: upcomingCount, icon: "📅", color: "#60a5fa" },
            { label: "Total Spent", value: fmt(totalSpent), icon: "💳", color: "var(--accent)" },
          ].map(s => (
            <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 24px" }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: s.color, letterSpacing: "-0.5px" }}>{s.value}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 2, fontWeight: 500 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* FILTER TABS */}
        <div style={{ display: "flex", gap: 6, marginBottom: 20, background: "var(--surface)", borderRadius: 10, padding: 6, width: "fit-content" }}>
          {(["all", "active", "confirmed", "completed", "cancelled"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: "7px 16px", borderRadius: 7, border: "none", background: filter === f ? "var(--accent)" : "transparent", color: filter === f ? "#000" : "var(--muted)", cursor: "pointer", fontSize: 13, fontWeight: 600, textTransform: "capitalize" }}>
              {f}
            </button>
          ))}
        </div>

        {/* BOOKINGS LIST */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {bookings.length === 0 ? (
            <div style={{ textAlign: "center", padding: "48px 0", color: "var(--muted)" }}>
              <div style={{ fontSize: 36, marginBottom: 12 }}>📋</div>
              <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>No bookings here</div>
              <Link href="/vehicles" style={{ color: "var(--accent)", textDecoration: "none", fontSize: 14 }}>Browse vehicles to book →</Link>
            </div>
          ) : bookings.map(b => {
            const v = getVehicle(b.vehicleId);
            const sc = STATUS_CONFIG[b.status];
            if (!v) return null;
            return (
              <div key={b.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, display: "flex", gap: 20, alignItems: "flex-start" }}>
                <img src={v.image} alt="" style={{ width: 120, height: 80, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{v.make} {v.model}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)" }}>Ref: <span style={{ color: "var(--accent)", fontWeight: 600 }}>{b.refCode}</span></div>
                    </div>
                    <span style={{ background: sc.bg, color: sc.color, padding: "4px 12px", borderRadius: 100, fontSize: 12, fontWeight: 700 }}>{sc.label}</span>
                  </div>
                  <div style={{ display: "flex", gap: 24, fontSize: 13, color: "var(--muted)", marginBottom: 12 }}>
                    <span>📅 {b.startDate} → {b.endDate}</span>
                    <span>💳 {fmt(b.totalPrice)}</span>
                    {b.addons.length > 0 && <span>+ {b.addons.join(", ")}</span>}
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <Link href={`/vehicles/${v.id}`} style={{ fontSize: 13, color: "var(--accent)", textDecoration: "none", fontWeight: 500 }}>View Vehicle →</Link>
                    {b.status === "confirmed" && <span style={{ fontSize: 13, color: "var(--muted)" }}>· Cancellation available 24h before pickup</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ marginTop: 32, textAlign: "center" }}>
          <Link href="/vehicles" style={{ background: "var(--accent)", color: "#000", textDecoration: "none", padding: "12px 28px", borderRadius: 8, fontWeight: 700, fontSize: 14, display: "inline-block" }}>
            Book Another Vehicle
          </Link>
        </div>
      </div>
    </div>
  );
}
