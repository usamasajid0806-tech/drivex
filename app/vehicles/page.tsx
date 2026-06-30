"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { VEHICLES, fmt, categoryLabel } from "@/lib/data";
import type { VehicleCategory, FuelType, Transmission } from "@/lib/data";

const CATEGORY_ICONS: Record<VehicleCategory, string> = {
  economy: "⚡", suv: "🏔️", luxury: "💎", van: "🚐", sports: "🏎️",
};

export default function VehiclesPage() {
  const [category, setCategory] = useState<VehicleCategory | "">("");
  const [transmission, setTransmission] = useState<Transmission | "">("");
  const [fuel, setFuel] = useState<FuelType | "">("");
  const [maxPrice, setMaxPrice] = useState(500);
  const [seats, setSeats] = useState(0);
  const [sort, setSort] = useState<"price_asc" | "price_desc" | "rating">("price_asc");
  const [showAvailableOnly, setShowAvailableOnly] = useState(true);

  const filtered = useMemo(() => {
    let v = VEHICLES.filter(v => {
      if (showAvailableOnly && v.status !== "available") return false;
      if (category && v.category !== category) return false;
      if (transmission && v.transmission !== transmission) return false;
      if (fuel && v.fuelType !== fuel) return false;
      if (v.dailyRate > maxPrice) return false;
      if (seats > 0 && v.seats < seats) return false;
      return true;
    });
    if (sort === "price_asc") v = v.sort((a, b) => a.dailyRate - b.dailyRate);
    if (sort === "price_desc") v = v.sort((a, b) => b.dailyRate - a.dailyRate);
    if (sort === "rating") v = v.sort((a, b) => b.rating - a.rating);
    return v;
  }, [category, transmission, fuel, maxPrice, seats, sort, showAvailableOnly]);

  const STATUS_COLORS: Record<string, string> = {
    available: "var(--success)",
    rented: "var(--warning)",
    maintenance: "var(--danger)",
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,12,16,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <Link href="/" style={{ textDecoration: "none", fontSize: 22, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>DriveX</Link>
        <div style={{ display: "flex", gap: 8 }}>
          <Link href="/dashboard" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14 }}>My Bookings</Link>
          <Link href="/admin" style={{ color: "var(--muted)", textDecoration: "none", padding: "8px 14px", fontSize: 14 }}>Admin</Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px", display: "flex", gap: 28, alignItems: "flex-start" }}>
        {/* SIDEBAR FILTERS */}
        <aside style={{ width: 240, flexShrink: 0, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, position: "sticky", top: 80 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, marginBottom: 20, paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>Filters</h3>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Category</label>
            {(["", "economy", "suv", "luxury", "sports", "van"] as (VehicleCategory | "")[]).map(c => (
              <button key={c} onClick={() => setCategory(c)} style={{ display: "block", width: "100%", textAlign: "left", padding: "8px 10px", borderRadius: 7, background: category === c ? "rgba(232,197,71,0.15)" : "transparent", color: category === c ? "var(--accent)" : "var(--text)", border: "none", cursor: "pointer", fontSize: 13, marginBottom: 2, fontWeight: category === c ? 600 : 400 }}>
                {c === "" ? "All Categories" : `${CATEGORY_ICONS[c as VehicleCategory]} ${categoryLabel(c as VehicleCategory)}`}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Max Price/Day: {fmt(maxPrice)}</label>
            <input type="range" min={40} max={500} step={10} value={maxPrice} onChange={e => setMaxPrice(+e.target.value)} style={{ width: "100%", accentColor: "var(--accent)" }} />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "var(--muted)", marginTop: 4 }}>
              <span>$40</span><span>$500</span>
            </div>
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Transmission</label>
            {(["", "automatic", "manual"] as (Transmission | "")[]).map(t => (
              <button key={t} onClick={() => setTransmission(t)} style={{ display: "inline-block", padding: "6px 12px", borderRadius: 6, background: transmission === t ? "rgba(232,197,71,0.15)" : "transparent", color: transmission === t ? "var(--accent)" : "var(--muted)", border: `1px solid ${transmission === t ? "var(--accent)" : "var(--border)"}`, cursor: "pointer", fontSize: 12, marginRight: 6, marginBottom: 6, fontWeight: 500 }}>
                {t === "" ? "Any" : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Fuel Type</label>
            {(["", "petrol", "diesel", "electric", "hybrid"] as (FuelType | "")[]).map(f => (
              <button key={f} onClick={() => setFuel(f)} style={{ display: "inline-block", padding: "6px 12px", borderRadius: 6, background: fuel === f ? "rgba(232,197,71,0.15)" : "transparent", color: fuel === f ? "var(--accent)" : "var(--muted)", border: `1px solid ${fuel === f ? "var(--accent)" : "var(--border)"}`, cursor: "pointer", fontSize: 12, marginRight: 6, marginBottom: 6, fontWeight: 500 }}>
                {f === "" ? "Any" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", display: "block", marginBottom: 8 }}>Min Seats</label>
            {[0, 2, 4, 5, 7].map(s => (
              <button key={s} onClick={() => setSeats(s)} style={{ display: "inline-block", padding: "6px 12px", borderRadius: 6, background: seats === s ? "rgba(232,197,71,0.15)" : "transparent", color: seats === s ? "var(--accent)" : "var(--muted)", border: `1px solid ${seats === s ? "var(--accent)" : "var(--border)"}`, cursor: "pointer", fontSize: 12, marginRight: 6, marginBottom: 6, fontWeight: 500 }}>
                {s === 0 ? "Any" : `${s}+`}
              </button>
            ))}
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 13 }}>
            <input type="checkbox" checked={showAvailableOnly} onChange={e => setShowAvailableOnly(e.target.checked)} style={{ accentColor: "var(--accent)", width: 14, height: 14 }} />
            Available only
          </label>
        </aside>

        {/* RESULTS */}
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>{filtered.length} Vehicles</h1>
            <select value={sort} onChange={e => setSort(e.target.value as typeof sort)} style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)", padding: "8px 14px", borderRadius: 8, fontSize: 13 }}>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "var(--muted)" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🚗</div>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>No vehicles match your filters</div>
              <div style={{ fontSize: 14 }}>Try adjusting your search criteria</div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 18 }}>
              {filtered.map(v => (
                <Link key={v.id} href={`/vehicles/${v.id}`} style={{ textDecoration: "none" }}>
                  <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", transition: "border-color .2s, transform .2s", cursor: "pointer" }}
                    onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--accent)"; el.style.transform = "translateY(-2px)"; }}
                    onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.borderColor = "var(--border)"; el.style.transform = "translateY(0)"; }}
                  >
                    <div style={{ position: "relative", height: 170 }}>
                      <img src={v.image} alt={`${v.make} ${v.model}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div style={{ position: "absolute", top: 10, right: 10, background: "rgba(10,12,16,0.85)", backdropFilter: "blur(8px)", borderRadius: 6, padding: "3px 8px", fontSize: 11, fontWeight: 700, color: STATUS_COLORS[v.status] }}>
                        ● {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                      </div>
                      <div style={{ position: "absolute", top: 10, left: 10, background: "rgba(10,12,16,0.85)", backdropFilter: "blur(8px)", borderRadius: 6, padding: "3px 8px", fontSize: 11, fontWeight: 700, color: "var(--accent)", textTransform: "uppercase" }}>
                        {categoryLabel(v.category)}
                      </div>
                    </div>
                    <div style={{ padding: "14px 16px" }}>
                      <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{v.make} {v.model}</div>
                      <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>{v.year} · {v.seats} seats · {v.fuelType} · 📍 {v.location}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div>
                          <span style={{ fontSize: 20, fontWeight: 800, color: "var(--accent)" }}>{fmt(v.dailyRate)}</span>
                          <span style={{ fontSize: 12, color: "var(--muted)" }}>/day</span>
                        </div>
                        <div style={{ fontSize: 12, color: "var(--muted)" }}>⭐ {v.rating}</div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
