"use client";
import { useState, useEffect, useCallback } from "react";
import type { VillageInfoData, LeaderData, FactData } from "@/lib/villageStore";
import {
  getStoredVillage, saveVillage, resetVillage,
  getStoredLeaders, upsertLeader, deleteStoredLeader, generateLeaderId,
  getStoredFacts, upsertFact, deleteStoredFact, generateFactId, resetVillageData,
} from "@/lib/villageStore";

// ── Leader Modal ──────────────────────────────────────────────────────────────
function LeaderModal({ item, onSave, onClose }: { item: LeaderData | null; onSave: (l: LeaderData) => void; onClose: () => void }) {
  const isEdit = !!(item && item.id);
  const [form, setForm] = useState<Omit<LeaderData, "id">>(
    item ? { ...item } : { name: "", title: "Sarpanch", servingSince: new Date().getFullYear(), tenureStart: new Date().getFullYear(), tenureEnd: "Present", photoUrl: "", description: "" }
  );
  const [saving, setSaving] = useState(false);
  const set = (k: keyof typeof form, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    setTimeout(() => { onSave({ ...form, id: isEdit ? item!.id : generateLeaderId(), servingSince: Number(form.servingSince), tenureStart: Number(form.tenureStart) }); setSaving(false); }, 400);
  };

  return (
    <div style={O.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={O.modal}>
        <div style={O.header}>
          <div><h2 style={O.title}>{isEdit ? "✏️ Edit Leader" : "➕ Add Leader"}</h2></div>
          <button style={O.closeBtn} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} style={O.form}>
          <div style={O.grid2}>
            <Field label="Full Name *"><input required style={O.input} value={form.name} onChange={e => set("name", e.target.value)} placeholder="Shri Ram Singh" /></Field>
            <Field label="Title / Role *"><input required style={O.input} value={form.title} onChange={e => set("title", e.target.value)} placeholder="Sarpanch" /></Field>
          </div>
          <div style={O.grid3}>
            <Field label="Serving Since"><input type="number" style={O.input} value={form.servingSince} onChange={e => set("servingSince", Number(e.target.value))} /></Field>
            <Field label="Tenure Start"><input type="number" style={O.input} value={form.tenureStart} onChange={e => set("tenureStart", Number(e.target.value))} /></Field>
            <Field label="Tenure End"><input style={O.input} value={form.tenureEnd} onChange={e => set("tenureEnd", e.target.value)} placeholder="Present or 2020" /></Field>
          </div>
          <Field label="Photo URL"><input style={O.input} value={form.photoUrl} onChange={e => set("photoUrl", e.target.value)} placeholder="https://..." /></Field>
          {form.photoUrl && (
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "10px 0" }}>
              <img src={form.photoUrl} alt="leader" style={{ width: 64, height: 64, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(99,102,241,0.4)" }} onError={e => (e.currentTarget.style.display = "none")} />
              <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>Photo preview</span>
            </div>
          )}
          <Field label="Description *"><textarea required style={{ ...O.input, minHeight: 90, resize: "vertical" }} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Brief bio..." /></Field>
          <div style={O.actions}>
            <button type="button" style={O.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={O.saveBtn} disabled={saving}>{saving ? "Saving..." : isEdit ? "💾 Save" : "✅ Add Leader"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Fact Modal ────────────────────────────────────────────────────────────────
function FactModal({ item, onSave, onClose }: { item: FactData | null; onSave: (f: FactData) => void; onClose: () => void }) {
  const isEdit = !!(item && item.id);
  const [form, setForm] = useState<Omit<FactData, "id">>(item ? { ...item } : { value: 0, suffix: "+", label: "", description: "" });
  const [saving, setSaving] = useState(false);
  const set = (k: keyof typeof form, v: string | number) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    setTimeout(() => { onSave({ ...form, id: isEdit ? item!.id : generateFactId(), value: Number(form.value) }); setSaving(false); }, 400);
  };

  return (
    <div style={O.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={{ ...O.modal, maxWidth: 480 }}>
        <div style={O.header}>
          <div><h2 style={O.title}>{isEdit ? "✏️ Edit Fact" : "➕ Add Village Fact"}</h2></div>
          <button style={O.closeBtn} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} style={O.form}>
          <div style={O.grid2}>
            <Field label="Value *"><input required type="number" style={O.input} value={form.value} onChange={e => set("value", Number(e.target.value))} /></Field>
            <Field label="Suffix (e.g. +, %)"><input style={O.input} value={form.suffix} onChange={e => set("suffix", e.target.value)} placeholder="+" /></Field>
          </div>
          <Field label="Label *"><input required style={O.input} value={form.label} onChange={e => set("label", e.target.value)} placeholder="Population" /></Field>
          <Field label="Description *"><input required style={O.input} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Residents call Sarangpur home" /></Field>
          <div style={O.actions}>
            <button type="button" style={O.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={O.saveBtn} disabled={saving}>{saving ? "Saving..." : isEdit ? "💾 Save" : "✅ Add Fact"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><label style={O.label}>{label}</label>{children}</div>;
}

// ── Main Village Section ──────────────────────────────────────────────────────
export default function VillageSection({ showToast }: { showToast: (m: string, t?: "success" | "error") => void }) {
  const [village, setVillage] = useState<VillageInfoData | null>(null);
  const [leaders, setLeaders] = useState<LeaderData[]>([]);
  const [facts, setFacts] = useState<FactData[]>([]);
  const [leaderModal, setLeaderModal] = useState<LeaderData | null | undefined>(undefined);
  const [factModal, setFactModal] = useState<FactData | null | undefined>(undefined);
  const [deleteLeaderId, setDeleteLeaderId] = useState<number | null>(null);
  const [deleteFactId, setDeleteFactId] = useState<number | null>(null);
  const [villageSaving, setVillageSaving] = useState(false);

  const load = useCallback(() => {
    setVillage(getStoredVillage());
    setLeaders(getStoredLeaders());
    setFacts(getStoredFacts());
  }, []);
  useEffect(() => { load(); }, [load]);

  const handleVillageSave = (e: React.FormEvent) => {
    e.preventDefault(); if (!village) return; setVillageSaving(true);
    setTimeout(() => { saveVillage(village); setVillageSaving(false); showToast("Village info saved! ✅"); }, 400);
  };

  const handleLeaderSave = (l: LeaderData) => { upsertLeader(l); load(); setLeaderModal(undefined); showToast(leaderModal?.id ? "Leader updated! ✅" : "Leader added! ✅"); };
  const handleFactSave = (f: FactData) => { upsertFact(f); load(); setFactModal(undefined); showToast(factModal?.id ? "Fact updated! ✅" : "Fact added! ✅"); };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>

      {/* ── Village Basic Info ── */}
      <section style={S.section}>
        <div style={S.secHeader}>
          <div><h2 style={S.secTitle}>🏡 Village Basic Info</h2><p style={S.secSub}>Core village details shown across the site</p></div>
          <button style={S.resetBtn} onClick={() => { resetVillageData(); load(); showToast("Village data reset."); }}>🔄 Reset All</button>
        </div>
        {village && (
          <form onSubmit={handleVillageSave} style={S.form}>
            <div style={S.grid2}>
              <Field label="Village Name *"><input required style={O.input} value={village.name} onChange={e => setVillage(v => v ? { ...v, name: e.target.value } : v)} /></Field>
              <Field label="District *"><input required style={O.input} value={village.district} onChange={e => setVillage(v => v ? { ...v, district: e.target.value } : v)} /></Field>
            </div>
            <div style={S.grid2}>
              <Field label="State *"><input required style={O.input} value={village.state} onChange={e => setVillage(v => v ? { ...v, state: e.target.value } : v)} /></Field>
              <Field label="Pincode *"><input required style={O.input} value={village.pincode} onChange={e => setVillage(v => v ? { ...v, pincode: e.target.value } : v)} /></Field>
            </div>
            <div style={{ textAlign: "right" }}>
              <button type="submit" style={S.saveBtn} disabled={villageSaving}>{villageSaving ? "Saving..." : "💾 Save Village Info"}</button>
            </div>
          </form>
        )}
      </section>

      {/* ── Leaders ── */}
      <section style={S.section}>
        <div style={S.secHeader}>
          <div><h2 style={S.secTitle}>👑 Village Leaders</h2><p style={S.secSub}>{leaders.length} leaders listed</p></div>
          <button style={S.addBtn} onClick={() => setLeaderModal(null)}>➕ Add Leader</button>
        </div>
        <div style={S.leaderGrid}>
          {leaders.map(l => (
            <div key={l.id} style={S.leaderCard}>
              <img src={l.photoUrl} alt={l.name} style={S.avatar} onError={e => (e.currentTarget.src = "https://via.placeholder.com/80x80?text=No+Photo")} />
              <div style={S.leaderInfo}>
                <p style={S.leaderName}>{l.name}</p>
                <p style={S.leaderTitle}>{l.title}</p>
                <p style={S.leaderTenure}>📅 {l.tenureStart} – {l.tenureEnd}</p>
                <p style={S.leaderDesc}>{l.description.slice(0, 100)}...</p>
              </div>
              <div style={S.leaderActions}>
                <button style={S.editBtn} onClick={() => setLeaderModal(l)}>✏️ Edit</button>
                <button style={S.delBtn} onClick={() => setDeleteLeaderId(l.id)}>🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Village Facts ── */}
      <section style={S.section}>
        <div style={S.secHeader}>
          <div><h2 style={S.secTitle}>📊 Village Facts & Statistics</h2><p style={S.secSub}>{facts.length} facts displayed on homepage</p></div>
          <button style={S.addBtn} onClick={() => setFactModal(null)}>➕ Add Fact</button>
        </div>
        <div style={S.factsGrid}>
          {facts.map(f => (
            <div key={f.id} style={S.factCard}>
              <div style={S.factValue}>{f.value}<span style={S.factSuffix}>{f.suffix}</span></div>
              <div style={S.factLabel}>{f.label}</div>
              <div style={S.factDesc}>{f.description}</div>
              <div style={S.factActions}>
                <button style={S.editBtn} onClick={() => setFactModal(f)}>✏️</button>
                <button style={S.delBtn} onClick={() => setDeleteFactId(f.id)}>🗑️</button>
              </div>
            </div>
          ))}
          <div style={S.addFactCard} onClick={() => setFactModal(null)}>
            <span style={{ fontSize: 28 }}>➕</span>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 12, margin: "6px 0 0" }}>Add</p>
          </div>
        </div>
      </section>

      {/* Modals */}
      {leaderModal !== undefined && <LeaderModal item={leaderModal} onSave={handleLeaderSave} onClose={() => setLeaderModal(undefined)} />}
      {factModal !== undefined && <FactModal item={factModal} onSave={handleFactSave} onClose={() => setFactModal(undefined)} />}

      {/* Delete Confirms */}
      {deleteLeaderId !== null && (
        <div style={S.confirmOverlay}><div style={S.confirmBox}>
          <p style={{ fontSize: 40, margin: "0 0 12px" }}>⚠️</p>
          <h3 style={{ color: "#fff", margin: "0 0 8px" }}>Delete Leader?</h3>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 24px" }}>This cannot be undone.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button style={S.cancelBtn} onClick={() => setDeleteLeaderId(null)}>Cancel</button>
            <button style={S.delConfirmBtn} onClick={() => { deleteStoredLeader(deleteLeaderId); load(); setDeleteLeaderId(null); showToast("Leader deleted.", "error"); }}>🗑️ Delete</button>
          </div>
        </div></div>
      )}
      {deleteFactId !== null && (
        <div style={S.confirmOverlay}><div style={S.confirmBox}>
          <p style={{ fontSize: 40, margin: "0 0 12px" }}>⚠️</p>
          <h3 style={{ color: "#fff", margin: "0 0 8px" }}>Delete Fact?</h3>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 24px" }}>This cannot be undone.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button style={S.cancelBtn} onClick={() => setDeleteFactId(null)}>Cancel</button>
            <button style={S.delConfirmBtn} onClick={() => { deleteStoredFact(deleteFactId); load(); setDeleteFactId(null); showToast("Fact deleted.", "error"); }}>🗑️ Delete</button>
          </div>
        </div></div>
      )}
    </div>
  );
}

const base: React.CSSProperties = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
const O: Record<string, React.CSSProperties> = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 },
  modal: { background: "linear-gradient(160deg,#1e1b4b 0%,#1a1a2e 100%)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 20, width: "100%", maxWidth: 640, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "28px 28px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  title: { color: "#fff", fontSize: 20, fontWeight: 700, margin: 0 },
  closeBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 16, padding: "6px 12px" },
  form: { display: "flex", flexDirection: "column", gap: 16, padding: "24px 28px 28px" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  grid3: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 },
  label: { color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 600, letterSpacing: 0.5 },
  input: { ...base },
  actions: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "12px 24px" },
  saveBtn: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "12px 28px", boxShadow: "0 4px 16px rgba(99,102,241,0.4)" },
};
const S: Record<string, React.CSSProperties> = {
  section: { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 24 },
  secHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 },
  secTitle: { color: "#fff", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }, secSub: { color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 },
  form: { display: "flex", flexDirection: "column", gap: 16 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  resetBtn: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "9px 16px" },
  addBtn: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700, padding: "9px 18px", boxShadow: "0 4px 12px rgba(99,102,241,0.3)" },
  saveBtn: { background: "linear-gradient(135deg,#059669,#10b981)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "12px 24px", boxShadow: "0 4px 12px rgba(16,185,129,0.3)" },
  leaderGrid: { display: "flex", flexDirection: "column", gap: 14 },
  leaderCard: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 14, padding: 16, display: "flex", alignItems: "flex-start", gap: 16 },
  avatar: { width: 72, height: 72, borderRadius: "50%", objectFit: "cover", border: "2px solid rgba(99,102,241,0.3)", flexShrink: 0 },
  leaderInfo: { flex: 1 },
  leaderName: { color: "#e2e8f0", fontWeight: 700, fontSize: 15, margin: "0 0 3px" },
  leaderTitle: { color: "#a5b4fc", fontSize: 12, fontWeight: 600, margin: "0 0 4px" },
  leaderTenure: { color: "rgba(255,255,255,0.4)", fontSize: 11, margin: "0 0 6px" },
  leaderDesc: { color: "rgba(255,255,255,0.5)", fontSize: 12, lineHeight: 1.5, margin: 0 },
  leaderActions: { display: "flex", flexDirection: "column", gap: 8, flexShrink: 0 },
  editBtn: { background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 8, color: "#a5b4fc", cursor: "pointer", fontSize: 12, fontWeight: 600, padding: "6px 12px" },
  delBtn: { background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, color: "#fca5a5", cursor: "pointer", fontSize: 14, padding: "6px 10px" },
  factsGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 14 },
  factCard: { background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", borderRadius: 14, padding: 18, textAlign: "center" },
  factValue: { color: "#fff", fontWeight: 900, fontSize: 28, lineHeight: 1 },
  factSuffix: { color: "#a5b4fc", fontSize: 20 },
  factLabel: { color: "#c7d2fe", fontSize: 13, fontWeight: 700, margin: "6px 0 4px" },
  factDesc: { color: "rgba(255,255,255,0.4)", fontSize: 11, marginBottom: 12 },
  factActions: { display: "flex", gap: 6, justifyContent: "center" },
  addFactCard: { background: "rgba(255,255,255,0.02)", border: "2px dashed rgba(255,255,255,0.1)", borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 130, cursor: "pointer" },
  confirmOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 },
  confirmBox: { background: "linear-gradient(160deg,#1e1b4b,#1a1a2e)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "40px 32px", textAlign: "center", maxWidth: 340, width: "100%" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "10px 24px" },
  delConfirmBtn: { background: "linear-gradient(135deg,#dc2626,#ef4444)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "10px 24px" },
};
