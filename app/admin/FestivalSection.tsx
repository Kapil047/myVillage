"use client";
import { useState, useEffect, useCallback } from "react";
import type { FestivalItem } from "@/lib/festivalStore";
import { getStoredFestivals, upsertFestival, deleteStoredFestival, resetFestivals, generateFestivalId } from "@/lib/festivalStore";

const CATS = ["Festival", "Annual Event", "Community", "community", "festival", "panchayat", "health"];

const CAT_COLORS: Record<string, string> = {
  Festival: "#f59e0b", "Annual Event": "#8b5cf6", Community: "#10b981",
  community: "#10b981", festival: "#f59e0b", panchayat: "#3b82f6", health: "#ef4444",
};

function Modal({ item, onSave, onClose }: { item: FestivalItem | null; onSave: (f: FestivalItem) => void; onClose: () => void }) {
  const isEdit = !!(item && item.id);
  const [form, setForm] = useState<Omit<FestivalItem, "id">>(
    item ? { title: item.title, image: item.image, description: item.description, category: item.category }
      : { title: "", image: "", description: "", category: "Festival" }
  );
  const [saving, setSaving] = useState(false);
  const set = (k: keyof typeof form, v: string) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    setTimeout(() => { onSave({ ...form, id: isEdit ? item!.id : generateFestivalId() }); setSaving(false); }, 400);
  };

  return (
    <div style={O.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={O.modal}>
        <div style={O.header}>
          <div><h2 style={O.title}>{isEdit ? "✏️ Edit Festival/Event" : "➕ Add Festival/Event"}</h2></div>
          <button style={O.closeBtn} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} style={O.form}>
          <div style={O.grid2}>
            <Field label="Title *"><input required style={O.input} value={form.title} onChange={e => set("title", e.target.value)} placeholder="e.g. Holi Celebration" /></Field>
            <Field label="Category *">
              <select style={O.input} value={form.category} onChange={e => set("category", e.target.value)}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Image URL *"><input required style={O.input} value={form.image} onChange={e => set("image", e.target.value)} placeholder="https://images.unsplash.com/..." /></Field>
          {form.image && <div style={O.prevWrap}><img src={form.image} alt="preview" style={O.prev} onError={e => (e.currentTarget.style.display = "none")} /></div>}
          <Field label="Description *"><textarea required style={{ ...O.input, minHeight: 80, resize: "vertical" }} value={form.description} onChange={e => set("description", e.target.value)} placeholder="Short description..." /></Field>
          <div style={O.actions}>
            <button type="button" style={O.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={O.saveBtn} disabled={saving}>{saving ? "Saving..." : isEdit ? "💾 Save" : "✅ Add"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><label style={O.label}>{label}</label>{children}</div>;
}

export default function FestivalSection({ showToast }: { showToast: (m: string, t?: "success" | "error") => void }) {
  const [items, setItems] = useState<FestivalItem[]>([]);
  const [modal, setModal] = useState<FestivalItem | null | undefined>(undefined);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const load = useCallback(() => setItems(getStoredFestivals()), []);
  useEffect(() => { load(); }, [load]);

  const displayed = items.filter(f => !search || f.title.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (item: FestivalItem) => {
    upsertFestival(item); load(); setModal(undefined);
    showToast(modal?.id ? "Festival updated! ✅" : "Festival added! ✅");
  };
  const handleDelete = (id: number) => { deleteStoredFestival(id); load(); setDeleteId(null); showToast("Festival deleted.", "error"); };

  return (
    <div>
      <div style={S.topbar}>
        <div><h2 style={S.secTitle}>🎉 Festivals & Cultural Events</h2><p style={S.secSub}>{items.length} entries total</p></div>
        <div style={S.acts}>
          <button style={S.resetBtn} onClick={() => { resetFestivals(); load(); showToast("Festivals reset."); }}>🔄 Reset</button>
          <button style={S.addBtn} onClick={() => setModal(null)}>➕ Add Festival</button>
        </div>
      </div>

      <div style={S.filterRow}>
        <input style={S.search} placeholder="🔍 Search festivals..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Card Grid */}
      <div style={S.grid}>
        {displayed.map(f => (
          <div key={f.id} style={S.card}>
            <div style={S.imgWrap}>
              <img src={f.image} alt={f.title} style={S.img} onError={e => (e.currentTarget.src = "https://via.placeholder.com/300x180?text=No+Image")} />
              <span style={{ ...S.catBadge, background: (CAT_COLORS[f.category] || "#6366f1") + "cc" }}>{f.category}</span>
            </div>
            <div style={S.cardBody}>
              <p style={S.cardTitle}>{f.title}</p>
              <p style={S.cardDesc}>{f.description}</p>
              <div style={S.cardActions}>
                <button style={S.editBtn} onClick={() => setModal(f)}>✏️ Edit</button>
                <button style={S.delBtn} onClick={() => setDeleteId(f.id)}>🗑️ Delete</button>
              </div>
            </div>
          </div>
        ))}
        <div style={S.addCard} onClick={() => setModal(null)}>
          <span style={{ fontSize: 36 }}>➕</span>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "8px 0 0" }}>Add New</p>
        </div>
      </div>

      {modal !== undefined && <Modal item={modal} onSave={handleSave} onClose={() => setModal(undefined)} />}

      {deleteId !== null && (
        <div style={S.confirmOverlay}>
          <div style={S.confirmBox}>
            <p style={{ fontSize: 40, margin: "0 0 12px" }}>⚠️</p>
            <h3 style={{ color: "#fff", margin: "0 0 8px" }}>Delete Festival?</h3>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, margin: "0 0 24px" }}>This cannot be undone.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
              <button style={S.cancelBtn} onClick={() => setDeleteId(null)}>Cancel</button>
              <button style={S.delConfirmBtn} onClick={() => handleDelete(deleteId)}>🗑️ Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const base: React.CSSProperties = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
const O: Record<string, React.CSSProperties> = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 },
  modal: { background: "linear-gradient(160deg,#1e1b4b 0%,#1a1a2e 100%)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 20, width: "100%", maxWidth: 600, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "28px 28px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  title: { color: "#fff", fontSize: 20, fontWeight: 700, margin: 0 },
  closeBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 16, padding: "6px 12px" },
  form: { display: "flex", flexDirection: "column", gap: 16, padding: "24px 28px 28px" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  label: { color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 600, letterSpacing: 0.5 },
  input: { ...base },
  prevWrap: { borderRadius: 10, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", maxHeight: 130 },
  prev: { width: "100%", height: 130, objectFit: "cover", display: "block" },
  actions: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "12px 24px" },
  saveBtn: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "12px 28px", boxShadow: "0 4px 16px rgba(99,102,241,0.4)" },
};
const S: Record<string, React.CSSProperties> = {
  topbar: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 },
  secTitle: { color: "#fff", fontSize: 22, fontWeight: 800, margin: "0 0 4px" }, secSub: { color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 },
  acts: { display: "flex", gap: 10 },
  resetBtn: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "9px 16px" },
  addBtn: { background: "linear-gradient(135deg,#f59e0b,#f97316)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700, padding: "9px 18px", boxShadow: "0 4px 12px rgba(245,158,11,0.3)" },
  filterRow: { marginBottom: 16 },
  search: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: 13, outline: "none", padding: "9px 14px", width: 260 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 20 },
  card: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, overflow: "hidden", transition: "border-color 0.2s" },
  imgWrap: { position: "relative" },
  img: { width: "100%", height: 160, objectFit: "cover", display: "block" },
  catBadge: { position: "absolute", top: 10, left: 10, borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, color: "#fff" },
  cardBody: { padding: 16 },
  cardTitle: { color: "#e2e8f0", fontSize: 15, fontWeight: 700, margin: "0 0 6px" },
  cardDesc: { color: "rgba(255,255,255,0.5)", fontSize: 12, margin: "0 0 14px", lineHeight: 1.5 },
  cardActions: { display: "flex", gap: 8 },
  editBtn: { flex: 1, background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 8, color: "#a5b4fc", cursor: "pointer", fontSize: 12, fontWeight: 600, padding: "7px 0" },
  delBtn: { background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, color: "#fca5a5", cursor: "pointer", fontSize: 12, padding: "7px 12px" },
  addCard: { background: "rgba(255,255,255,0.03)", border: "2px dashed rgba(255,255,255,0.12)", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 220, cursor: "pointer", transition: "border-color 0.2s" },
  confirmOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 },
  confirmBox: { background: "linear-gradient(160deg,#1e1b4b,#1a1a2e)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "40px 32px", textAlign: "center", maxWidth: 340, width: "100%" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "10px 24px" },
  delConfirmBtn: { background: "linear-gradient(135deg,#dc2626,#ef4444)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "10px 24px" },
};
