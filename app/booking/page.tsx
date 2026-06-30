"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { VEHICLES, ADDONS, PROMO_CODES, fmt, calcDays, getVehicle } from "@/lib/data";

function BookingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const vehicleId = searchParams.get("vehicleId") || "";
  const vehicle = getVehicle(vehicleId);

  const [step, setStep] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(0);
  const [promoError, setPromoError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [license, setLicense] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [refCode, setRefCode] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const days = startDate && endDate ? calcDays(startDate, endDate) : 0;
  const basePrice = vehicle ? vehicle.dailyRate * days : 0;
  const addonCost = ADDONS.filter(a => selectedAddons.includes(a.id)).reduce((sum, a) => sum + a.pricePerDay * days, 0);
  const discount = promoApplied > 0 ? Math.round((basePrice + addonCost) * promoApplied / 100) : 0;
  const total = basePrice + addonCost - discount;
  const deposit = vehicle?.depositAmount || 0;

  function toggleAddon(id: string) {
    setSelectedAddons(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function applyPromo() {
    const code = promo.toUpperCase().trim();
    if (PROMO_CODES[code]) {
      setPromoApplied(PROMO_CODES[code]);
      setPromoError("");
    } else {
      setPromoError("Invalid or expired promo code.");
      setPromoApplied(0);
    }
  }

  function handleSubmit() {
    const ref = `VRS-${Math.random().toString(36).substr(2, 5).toUpperCase()}`;
    setRefCode(ref);
    setConfirmed(true);
  }

  const STEPS = ["Dates", "Add-ons", "Driver Info", "Payment"];

  if (!vehicle) {
    return (
      <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16 }}>
        <div style={{ fontSize: 40 }}>🚗</div>
        <div style={{ fontSize: 18, fontWeight: 600 }}>No vehicle selected</div>
        <Link href="/vehicles" style={{ color: "var(--accent)", textDecoration: "none" }}>Browse vehicles →</Link>
      </div>
    );
  }

  if (confirmed) {
    return (
      <div style={{ minHeight: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 32, textAlign: "center" }}>
        <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>Booking Confirmed!</h2>
        <p style={{ color: "var(--muted)", marginBottom: 24, fontSize: 16 }}>A confirmation has been sent to {email}</p>
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: "24px 36px", marginBottom: 28, display: "inline-block" }}>
          <div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Reference Code</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.5px" }}>{refCode}</div>
        </div>
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, marginBottom: 28, textAlign: "left", minWidth: 280 }}>
          {[
            { label: "Vehicle", value: `${vehicle.make} ${vehicle.model}` },
            { label: "Pick-up", value: startDate },
            { label: "Return", value: endDate },
            { label: "Duration", value: `${days} days` },
            { label: "Total Paid", value: fmt(total) },
            { label: "Deposit", value: `${fmt(deposit)} (refundable)` },
          ].map(r => (
            <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: 14 }}>
              <span style={{ color: "var(--muted)" }}>{r.label}</span>
              <span style={{ fontWeight: 600 }}>{r.value}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Link href="/dashboard" style={{ background: "var(--accent)", color: "#000", textDecoration: "none", padding: "12px 24px", borderRadius: 8, fontWeight: 700, fontSize: 14 }}>View My Bookings</Link>
          <Link href="/vehicles" style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)", textDecoration: "none", padding: "12px 24px", borderRadius: 8, fontWeight: 600, fontSize: 14 }}>Browse More</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 24px" }}>
      {/* PROGRESS */}
      <div style={{ marginBottom: 36 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 20 }}>Book {vehicle.make} {vehicle.model}</h1>
        <div style={{ display: "flex", gap: 0 }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ flex: 1, display: "flex", alignItems: "center" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, background: step > i + 1 ? "var(--success)" : step === i + 1 ? "var(--accent)" : "var(--surface2)", color: step > i + 1 ? "#fff" : step === i + 1 ? "#000" : "var(--muted)", border: step <= i + 1 ? "2px solid " + (step === i + 1 ? "var(--accent)" : "var(--border)") : "none" }}>
                  {step > i + 1 ? "✓" : i + 1}
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, color: step === i + 1 ? "var(--accent)" : "var(--muted)", textAlign: "center", whiteSpace: "nowrap" }}>{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, background: step > i + 1 ? "var(--success)" : "var(--border)", margin: "0 4px", marginBottom: 18 }} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "flex-start" }}>
        {/* STEP CONTENT */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 28 }}>
          {/* STEP 1 */}
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Select Dates</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Pick-up Date</label>
                  <input type="date" min={today} value={startDate} onChange={e => setStartDate(e.target.value)} style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 14, colorScheme: "dark" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>Return Date</label>
                  <input type="date" min={startDate || today} value={endDate} onChange={e => setEndDate(e.target.value)} style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 14, colorScheme: "dark" }} />
                </div>
              </div>
              {days > 0 && (
                <div style={{ background: "rgba(232,197,71,0.1)", border: "1px solid rgba(232,197,71,0.25)", borderRadius: 8, padding: "12px 16px", fontSize: 14, color: "var(--accent)", fontWeight: 500 }}>
                  📅 {days} day{days > 1 ? "s" : ""} · Base cost: {fmt(basePrice)}
                </div>
              )}
              <div style={{ marginTop: 24, display: "flex", justifyContent: "flex-end" }}>
                <button onClick={() => { if (startDate && endDate) setStep(2); }} disabled={!startDate || !endDate} style={{ background: startDate && endDate ? "var(--accent)" : "var(--surface2)", color: startDate && endDate ? "#000" : "var(--muted)", border: "none", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: startDate && endDate ? "pointer" : "not-allowed" }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Select Add-ons</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {ADDONS.map(a => {
                  const selected = selectedAddons.includes(a.id);
                  return (
                    <div key={a.id} onClick={() => toggleAddon(a.id)} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", background: selected ? "rgba(232,197,71,0.08)" : "var(--surface2)", border: `1px solid ${selected ? "var(--accent)" : "var(--border)"}`, borderRadius: 10, cursor: "pointer" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ fontSize: 20 }}>{a.icon}</span>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 14 }}>{a.label}</div>
                          <div style={{ fontSize: 12, color: "var(--muted)" }}>{fmt(a.pricePerDay)}/day</div>
                        </div>
                      </div>
                      <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${selected ? "var(--accent)" : "var(--border)"}`, background: selected ? "var(--accent)" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#000" }}>
                        {selected && "✓"}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <div style={{ flex: 1, display: "flex", gap: 8 }}>
                  <input type="text" placeholder="Promo code (e.g. SAVE10)" value={promo} onChange={e => setPromo(e.target.value)} style={{ flex: 1, background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 13 }} />
                  <button onClick={applyPromo} style={{ background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>Apply</button>
                </div>
              </div>
              {promoApplied > 0 && <div style={{ fontSize: 13, color: "var(--success)", marginTop: 8 }}>✓ {promoApplied}% discount applied!</div>}
              {promoError && <div style={{ fontSize: 13, color: "var(--danger)", marginTop: 8 }}>✗ {promoError}</div>}
              <div style={{ display: "flex", gap: 10, marginTop: 24, justifyContent: "space-between" }}>
                <button onClick={() => setStep(1)} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--muted)", padding: "12px 20px", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>← Back</button>
                <button onClick={() => setStep(3)} style={{ background: "var(--accent)", color: "#000", border: "none", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Continue →</button>
              </div>
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Driver Information</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 24 }}>
                {[
                  { label: "Full Name", value: name, set: setName, placeholder: "John Smith", type: "text" },
                  { label: "Email Address", value: email, set: setEmail, placeholder: "john@example.com", type: "email" },
                  { label: "Phone Number", value: phone, set: setPhone, placeholder: "+1 555-0100", type: "tel" },
                  { label: "Driver's License Number", value: license, set: setLicense, placeholder: "DL-123456789", type: "text" },
                ].map(f => (
                  <div key={f.label}>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>{f.label}</label>
                    <input type={f.type} value={f.value} onChange={e => f.set(e.target.value)} placeholder={f.placeholder} style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 12px", borderRadius: 8, fontSize: 14 }} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
                <button onClick={() => setStep(2)} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--muted)", padding: "12px 20px", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>← Back</button>
                <button onClick={() => { if (name && email && phone && license) setStep(4); }} disabled={!name || !email || !phone || !license} style={{ background: name && email && phone && license ? "var(--accent)" : "var(--surface2)", color: name && email && phone && license ? "#000" : "var(--muted)", border: "none", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: name && email && phone && license ? "pointer" : "not-allowed" }}>
                  Continue →
                </button>
              </div>
            </div>
          )}

          {/* STEP 4 */}
          {step === 4 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 24 }}>Payment</h2>
              <div style={{ background: "rgba(232,197,71,0.06)", border: "1px solid rgba(232,197,71,0.2)", borderRadius: 10, padding: "12px 16px", fontSize: 13, color: "var(--muted)", marginBottom: 24 }}>
                🔒 This is a demo app — no real payment is processed. Click Confirm to simulate booking.
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Card Number</label>
                  <input type="text" defaultValue="4242 4242 4242 4242" readOnly style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--muted)", padding: "10px 12px", borderRadius: 8, fontSize: 14 }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>Expiry</label>
                    <input type="text" defaultValue="12/27" readOnly style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--muted)", padding: "10px 12px", borderRadius: 8, fontSize: 14 }} />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: 12, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 6 }}>CVV</label>
                    <input type="text" defaultValue="•••" readOnly style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--muted)", padding: "10px 12px", borderRadius: 8, fontSize: 14 }} />
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, justifyContent: "space-between" }}>
                <button onClick={() => setStep(3)} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--muted)", padding: "12px 20px", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>← Back</button>
                <button onClick={handleSubmit} style={{ background: "var(--accent)", color: "#000", border: "none", padding: "12px 28px", borderRadius: 8, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                  Confirm Booking — {fmt(total + deposit)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ORDER SUMMARY */}
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, position: "sticky", top: 80 }}>
          <h3 style={{ fontWeight: 700, fontSize: 15, margin: "0 0 16px", paddingBottom: 12, borderBottom: "1px solid var(--border)" }}>Order Summary</h3>
          <div style={{ marginBottom: 16, display: "flex", gap: 12, alignItems: "center" }}>
            <img src={vehicle.image} alt="" style={{ width: 64, height: 48, objectFit: "cover", borderRadius: 6 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{vehicle.make} {vehicle.model}</div>
              <div style={{ fontSize: 12, color: "var(--muted)" }}>{vehicle.year}</div>
            </div>
          </div>
          {[
            { label: `Base (${days || "?"} days × ${fmt(vehicle.dailyRate)})`, value: days > 0 ? fmt(basePrice) : "—" },
            ...ADDONS.filter(a => selectedAddons.includes(a.id)).map(a => ({ label: a.label, value: fmt(a.pricePerDay * days) })),
            ...(discount > 0 ? [{ label: `Promo (${promoApplied}% off)`, value: `-${fmt(discount)}` }] : []),
          ].map(r => (
            <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", fontSize: 13, borderBottom: "1px solid var(--border)" }}>
              <span style={{ color: "var(--muted)" }}>{r.label}</span>
              <span style={{ color: r.label.startsWith("Promo") ? "var(--success)" : "var(--text)", fontWeight: 500 }}>{r.value}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 0 4px", fontWeight: 700, fontSize: 15 }}>
            <span>Total</span>
            <span style={{ color: "var(--accent)" }}>{days > 0 ? fmt(total) : "—"}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: 12, color: "var(--muted)" }}>
            <span>+ Deposit (refundable)</span>
            <span>{fmt(deposit)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)" }}>
      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(10,12,16,0.95)", backdropFilter: "blur(12px)", borderBottom: "1px solid var(--border)", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <Link href="/" style={{ textDecoration: "none", fontSize: 22, fontWeight: 800, color: "var(--accent)", letterSpacing: "-1px" }}>DriveX</Link>
        <Link href="/vehicles" style={{ color: "var(--muted)", textDecoration: "none", fontSize: 14 }}>← Back to Fleet</Link>
      </nav>
      <Suspense fallback={<div style={{ padding: 40, textAlign: "center", color: "var(--muted)" }}>Loading...</div>}>
        <BookingForm />
      </Suspense>
    </div>
  );
}
