"use client";
import { useState } from "react";
import Link from "next/link";
import { VEHICLES, BOOKINGS, CUSTOMERS, fmt, getVehicle, categoryLabel } from "@/lib/data";
import type { Vehicle } from "@/lib/data";

type AdminTab = "overview" | "fleet" | "bookings" | "customers";

const STATUS_COLORS: Record<string, string> = {
  available: "var(--success)",
  rented: "var(--warning)",
  maintenance: "var(--danger)",
  confirmed: "#60a5fa",
  active: "var(--success)",
  completed: "var(--muted)",
  cancelled: "var(--danger)",
};

export default function AdminPage() {
  const [tab, setTab] = useState<AdminTab>("overview");

  const totalRevenue = BOOKINGS.filter(b => b.status !== "cancelled").reduce((s, b) => s + b.totalPrice, 0);
  const activeBookings = BOOKINGS.filter(b => b.status === "active" || b.status === "confirmed").length;
  const availableVehicles = VEHICLES.filter(v => v.status === "available").length;
  const utilisation = Math.round((VEHICLES.filter(v => v.status === "rented").length / VEHICLES.length) * 100);

  const OVERVIEW_STATS = [
    { label: "Total Revenue", value: fmt(totalRevenue), icon: "💰", change: "+12% vs last month", changePos: true },
    { label: "Active Bookings", value: activeBookings.toString(), icon: "📋", change: `${BOOKINGS.filter(b => b.status === "confirmed").length} upcoming`, changePos: true },
    { label: "Fleet Available", value: `${availableVehicles}/${VEHICLES.length}`, icon: "🚗", change: `${utilisation}% utilisation`, changePos: utilisation > 50 },
    { label: "Total Customers", value: CUSTOMERS.length.toString(), icon: "👥", change: "2 new this week", changePos: true },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", display: "flex" }}>
      {/* SIDEBAR */}
      <aside style={{ width: 220, background: "var(--surface)", borderRight: "1px solid var(--border)", padding: "24px 16px", flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflow: "auto" }}>
        <Link href="/" style={{ textDecoration: "none", fontSize: 20, fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.5px", display: "block", marginBottom: 32 }}>DriveX</Link>
        <div style={{ fontSize: 10, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8, paddingLeft: 10 }}>Admin Panel</div>
        {([
          { id: "overview", label: "Overview", icon: "📊" },
          { id: "fleet", label: "Fleet", icon: "🚗" },
          { id: "bookings", label: "Bookings", icon: "📋" },
          { id: "customers", label: "Customers", icon: "👥" },
        ] as { id: AdminTab; label: string; icon: string }[]).map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", borderRadius: 8, border: "none", background: tab === t.id ? "rgba(232,197,71,0.12)" : "transparent", color: tab === t.id ? "var(--accent)" : "var(--muted)", cursor: "pointer", fontSize: 14, fontWeight: tab === t.id ? 600 : 400, marginBottom: 2, textAlign: "left" }}>
            <span>{t.icon}</span>{t.label}
          </button>
        ))}
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 20, paddingTop: 16 }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "10px 12px", color: "var(--muted)", textDecoration: "none", fontSize: 14 }}>
            ← Back to Site
          </Link>
        </div>
      </aside>

      {/* MAIN */}
      <main style={{ flex: 1, padding: "32px 28px", overflow: "auto" }}>
        {/* OVERVIEW */}
        {tab === "overview" && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 4 }}>Dashboard</h1>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>June 29, 2026 — Real-time overview</p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 32 }}>
              {OVERVIEW_STATS.map(s => (
                <div key={s.label} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, padding: "20px 20px" }}>
                  <div style={{ fontSize: 22, marginBottom: 10 }}>{s.icon}</div>
                  <div style={{ fontSize: 26, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px", marginBottom: 2 }}>{s.value}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 500, marginBottom: 4 }}>{s.label}</div>
                  <div style={{ fontSize: 11, color: s.changePos ? "var(--success)" : "var(--danger)" }}>{s.change}</div>
                </div>
              ))}
            </div>

            <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 14 }}>Recent Bookings</h2>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    {["Ref", "Customer", "Vehicle", "Dates", "Amount", "Status"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BOOKINGS.map(b => {
                    const v = getVehicle(b.vehicleId);
                    return (
                      <tr key={b.id} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "14px 16px", fontSize: 13, color: "var(--accent)", fontWeight: 600 }}>{b.refCode}</td>
                        <td style={{ padding: "14px 16px", fontSize: 13 }}>{b.customerName}</td>
                        <td style={{ padding: "14px 16px", fontSize: 13 }}>{v ? `${v.make} ${v.model}` : "—"}</td>
                        <td style={{ padding: "14px 16px", fontSize: 12, color: "var(--muted)" }}>{b.startDate} → {b.endDate}</td>
                        <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600 }}>{fmt(b.totalPrice)}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ color: STATUS_COLORS[b.status] || "var(--muted)", fontSize: 12, fontWeight: 700 }}>● {b.status.charAt(0).toUpperCase() + b.status.slice(1)}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FLEET */}
        {tab === "fleet" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div>
                <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 2 }}>Fleet Management</h1>
                <p style={{ color: "var(--muted)", fontSize: 14, margin: 0 }}>{VEHICLES.length} vehicles in catalogue</p>
              </div>
              <button style={{ background: "var(--accent)", color: "#000", border: "none", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700, cursor: "pointer" }}>+ Add Vehicle</button>
            </div>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    {["Vehicle", "Category", "Rate/Day", "Location", "Seats", "Fuel", "Status", "Actions"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {VEHICLES.map(v => (
                    <tr key={v.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <img src={v.image} alt="" style={{ width: 48, height: 32, objectFit: "cover", borderRadius: 4 }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: 13 }}>{v.make} {v.model}</div>
                            <div style={{ fontSize: 11, color: "var(--muted)" }}>{v.year}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px", fontSize: 12 }}>{categoryLabel(v.category)}</td>
                      <td style={{ padding: "12px 16px", fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{fmt(v.dailyRate)}</td>
                      <td style={{ padding: "12px 16px", fontSize: 12, color: "var(--muted)" }}>{v.location}</td>
                      <td style={{ padding: "12px 16px", fontSize: 12 }}>{v.seats}</td>
                      <td style={{ padding: "12px 16px", fontSize: 12, textTransform: "capitalize" }}>{v.fuelType}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{ color: STATUS_COLORS[v.status], fontSize: 12, fontWeight: 700 }}>● {v.status.charAt(0).toUpperCase() + v.status.slice(1)}</span>
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "5px 10px", borderRadius: 5, fontSize: 11, cursor: "pointer" }}>Edit</button>
                          <Link href={`/vehicles/${v.id}`} style={{ background: "rgba(232,197,71,0.1)", border: "1px solid rgba(232,197,71,0.3)", color: "var(--accent)", padding: "5px 10px", borderRadius: 5, fontSize: 11, textDecoration: "none", fontWeight: 600 }}>View</Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === "bookings" && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 4 }}>Bookings</h1>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>{BOOKINGS.length} total bookings</p>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    {["Ref", "Customer", "Vehicle", "Pick-up", "Return", "Add-ons", "Total", "Status"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BOOKINGS.map(b => {
                    const v = getVehicle(b.vehicleId);
                    return (
                      <tr key={b.id} style={{ borderBottom: "1px solid var(--border)" }}>
                        <td style={{ padding: "14px 16px", fontSize: 13, color: "var(--accent)", fontWeight: 600 }}>{b.refCode}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ fontSize: 13, fontWeight: 500 }}>{b.customerName}</div>
                          <div style={{ fontSize: 11, color: "var(--muted)" }}>{b.customerEmail}</div>
                        </td>
                        <td style={{ padding: "14px 16px", fontSize: 13 }}>{v ? `${v.make} ${v.model}` : "—"}</td>
                        <td style={{ padding: "14px 16px", fontSize: 12, color: "var(--muted)" }}>{b.startDate}</td>
                        <td style={{ padding: "14px 16px", fontSize: 12, color: "var(--muted)" }}>{b.endDate}</td>
                        <td style={{ padding: "14px 16px", fontSize: 12, color: "var(--muted)" }}>{b.addons.length > 0 ? b.addons.join(", ") : "—"}</td>
                        <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600 }}>{fmt(b.totalPrice)}</td>
                        <td style={{ padding: "14px 16px" }}>
                          <span style={{ color: STATUS_COLORS[b.status] || "var(--muted)", fontSize: 12, fontWeight: 700 }}>● {b.status.charAt(0).toUpperCase() + b.status.slice(1)}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* CUSTOMERS */}
        {tab === "customers" && (
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 4 }}>Customers</h1>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>{CUSTOMERS.length} registered customers</p>
            <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--border)" }}>
                    {["Customer", "Phone", "Joined", "Bookings", "Total Spent"].map(h => (
                      <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CUSTOMERS.map(c => (
                    <tr key={c.id} style={{ borderBottom: "1px solid var(--border)" }}>
                      <td style={{ padding: "14px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(232,197,71,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 700, color: "var(--accent)" }}>
                            {c.name.charAt(0)}
                          </div>
                          <div>
                            <div style={{ fontSize: 13, fontWeight: 600 }}>{c.name}</div>
                            <div style={{ fontSize: 11, color: "var(--muted)" }}>{c.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "14px 16px", fontSize: 13, color: "var(--muted)" }}>{c.phone}</td>
                      <td style={{ padding: "14px 16px", fontSize: 13, color: "var(--muted)" }}>{c.joinedAt}</td>
                      <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600 }}>{c.totalBookings}</td>
                      <td style={{ padding: "14px 16px", fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{fmt(c.totalSpent)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
