"use client";
import { useState, useEffect, useCallback } from "react";
import type { NewsItem } from "@/app/interfaces/News";
import {
  getStoredNews, upsertNews, deleteStoredNews,
  resetNews, generateNewsId,
} from "@/lib/newsStore";
import { generateSlug } from "@/lib/eventsStore";

const CATS = ["Panchayat", "Events", "Farming", "Schemes", "Health", "Community"];

const CAT_COLORS: Record<string, string> = {
  Panchayat: "#3b82f6", Events: "#8b5cf6", Farming: "#10b981",
  Schemes: "#f59e0b", Health: "#ef4444", Community: "#ec4899",
};

function Modal({ item, onSave, onClose }: { item: NewsItem | null; onSave: (n: NewsItem) => void; onClose: () => void }) {
  const isEdit = !!item?.id;
  const empty: Omit<NewsItem, "id"> = { slug: "", title: "", description: "", content: [""], category: "Events", date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }), image: "", readTime: "3 min read", isFeatured: false };
  const [form, setForm] = useState<Omit<NewsItem, "id">>(item ? { ...item } : { ...empty });
  const [saving, setSaving] = useState(false);
  const set = (k: keyof typeof empty, v: string | boolean | string[]) => setForm(f => ({ ...f, [k]: v }));

  useEffect(() => {
    if (!isEdit && form.title) set("slug", generateSlug(form.title));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.title, isEdit]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    setTimeout(() => {
      onSave({ ...form, id: isEdit ? item!.id : generateNewsId(), content: Array.isArray(form.content) ? form.content : [String(form.content)] });
      setSaving(false);
    }, 400);
  };

  const contentStr = Array.isArray(form.content) ? form.content.join("\n\n") : String(form.content);

  return (
    <div style={O.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div style={O.modal}>
        <div style={O.header}>
          <div><h2 style={O.title}>{isEdit ? "✏️ Edit News" : "➕ Add News Article"}</h2><p style={O.sub}>Fill in the article details</p></div>
          <button style={O.closeBtn} onClick={onClose}>✕</button>
        </div>
        <form onSubmit={handleSubmit} style={O.form}>
          <div style={O.grid2}>
            <Field label="Title *"><input required style={O.input} value={form.title} onChange={e => set("title", e.target.value)} placeholder="News headline" /></Field>
            <Field label="Slug"><input style={O.input} value={form.slug} onChange={e => set("slug", e.target.value)} placeholder="auto-generated" /></Field>
          </div>
          <div style={O.grid2}>
            <Field label="Category *">
              <select style={O.input} value={form.category} onChange={e => set("category", e.target.value)}>
                {CATS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Date *"><input style={O.input} value={form.date} onChange={e => set("date", e.target.value)} placeholder="Jan 15, 2026" /></Field>
          </div>
          <div style={O.grid2}>
            <Field label="Read Time"><input style={O.input} value={form.readTime || ""} onChange={e => set("readTime", e.target.value)} placeholder="3 min read" /></Field>
            <Field label="Featured?">
              <select style={O.input} value={String(form.isFeatured ?? false)} onChange={e => set("isFeatured", e.target.value === "true")}>
                <option value="false">No</option><option value="true">Yes</option>
              </select>
            </Field>
          </div>
          <Field label="Image URL *"><input required style={O.input} value={form.image} onChange={e => set("image", e.target.value)} placeholder="https://images.unsplash.com/..." /></Field>
          {form.image && <div style={O.prevWrap}><img src={form.image} alt="preview" style={O.prev} onError={e => (e.currentTarget.style.display = "none")} /></div>}
          <Field label="Short Description *"><textarea required style={{ ...O.input, minHeight: 60, resize: "vertical" }} value={form.description} onChange={e => set("description", e.target.value)} placeholder="One-line summary..." /></Field>
          <Field label="Full Content * (paragraphs separated by blank lines)">
            <textarea required style={{ ...O.input, minHeight: 120, resize: "vertical" }} value={contentStr}
              onChange={e => set("content", e.target.value.split(/\n\n+/).map(p => p.trim()).filter(Boolean))}
              placeholder="Paragraph 1...&#10;&#10;Paragraph 2..." />
          </Field>
          <div style={O.actions}>
            <button type="button" style={O.cancelBtn} onClick={onClose}>Cancel</button>
            <button type="submit" style={O.saveBtn} disabled={saving}>{saving ? "Saving..." : isEdit ? "💾 Save" : "✅ Add Article"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div style={{ display: "flex", flexDirection: "column", gap: 6 }}><label style={O.label}>{label}</label>{children}</div>;
}

export default function NewsSection({ showToast }: { showToast: (m: string, t?: "success" | "error") => void }) {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [modal, setModal] = useState<NewsItem | null | undefined>(undefined);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");

  const load = useCallback(() => setNews(getStoredNews()), []);
  useEffect(() => { load(); }, [load]);

  const displayed = news
    .filter(n => filterCat === "all" || n.category === filterCat)
    .filter(n => !search || n.title.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (item: NewsItem) => {
    upsertNews(item); load(); setModal(undefined);
    showToast(modal?.id ? "News updated! ✅" : "News article added! ✅");
  };
  const handleDelete = (id: number) => {
    deleteStoredNews(id); load(); setDeleteId(null);
    showToast("Article deleted.", "error");
  };

  return (
    <div>
      <div style={S.topbar}>
        <div><h2 style={S.secTitle}>📰 News Articles</h2><p style={S.secSub}>{news.length} articles total</p></div>
        <div style={S.actions}>
          <button style={S.resetBtn} onClick={() => { resetNews(); load(); showToast("News reset to defaults."); }}>🔄 Reset</button>
          <button style={S.addBtn} onClick={() => setModal(null)}>➕ Add Article</button>
        </div>
      </div>

      <div style={S.filterRow}>
        <input style={S.search} placeholder="🔍 Search news..." value={search} onChange={e => setSearch(e.target.value)} />
        <select style={S.select} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          <option value="all">All Categories</option>
          {CATS.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div style={S.tableWrap}>
        <table style={S.table}>
          <thead><tr>{["Article", "Category", "Date", "Read Time", "Featured", "Actions"].map(h => <th key={h} style={S.th}>{h}</th>)}</tr></thead>
          <tbody>
            {displayed.length === 0
              ? <tr><td colSpan={6} style={{ ...S.td, textAlign: "center", color: "rgba(255,255,255,0.4)", padding: 40 }}>No articles found.</td></tr>
              : displayed.map((n, i) => (
                <tr key={n.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                  <td style={S.td}>
                    <div style={S.cell}>
                      <img src={n.image} alt={n.title} style={S.thumb} onError={e => (e.currentTarget.src = "https://via.placeholder.com/60x44?text=No+Img")} />
                      <div><p style={S.cellTitle}>{n.title}</p><p style={S.cellSub}>/{n.slug}</p></div>
                    </div>
                  </td>
                  <td style={S.td}><span style={{ ...S.badge, background: (CAT_COLORS[n.category] || "#6366f1") + "22", color: CAT_COLORS[n.category] || "#a5b4fc", border: `1px solid ${(CAT_COLORS[n.category] || "#6366f1")}44` }}>{n.category}</span></td>
                  <td style={S.td}><span style={S.dateText}>{n.date}</span></td>
                  <td style={S.td}><span style={S.mutedText}>{n.readTime || "—"}</span></td>
                  <td style={S.td}><span style={n.isFeatured ? S.featuredYes : S.featuredNo}>{n.isFeatured ? "⭐ Yes" : "No"}</span></td>
                  <td style={S.td}>
                    <div style={S.actionBtns}>
                      <button style={S.editBtn} onClick={() => setModal(n)}>✏️ Edit</button>
                      <button style={S.delBtn} onClick={() => setDeleteId(n.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {modal !== undefined && <Modal item={modal} onSave={handleSave} onClose={() => setModal(undefined)} />}

      {deleteId !== null && (
        <div style={S.confirmOverlay}>
          <div style={S.confirmBox}>
            <p style={{ fontSize: 40, margin: "0 0 12px" }}>⚠️</p>
            <h3 style={{ color: "#fff", margin: "0 0 8px" }}>Delete Article?</h3>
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

// ── Styles ──────────────────────────────────────────────────────────────────
const base: React.CSSProperties = { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, padding: "11px 14px", color: "#fff", fontSize: 14, outline: "none", width: "100%", boxSizing: "border-box", fontFamily: "inherit" };
const O: Record<string, React.CSSProperties> = {
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 },
  modal: { background: "linear-gradient(160deg,#1e1b4b 0%,#1a1a2e 100%)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 20, width: "100%", maxWidth: 700, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "28px 28px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" },
  title: { color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px" }, sub: { color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 },
  closeBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "#fff", cursor: "pointer", fontSize: 16, padding: "6px 12px" },
  form: { display: "flex", flexDirection: "column", gap: 16, padding: "24px 28px 28px" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  label: { color: "rgba(255,255,255,0.65)", fontSize: 12, fontWeight: 600, letterSpacing: 0.5 },
  input: { ...base }, prevWrap: { borderRadius: 10, overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)", maxHeight: 140 },
  prev: { width: "100%", height: 140, objectFit: "cover", display: "block" },
  actions: { display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 8, paddingTop: 16, borderTop: "1px solid rgba(255,255,255,0.08)" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "12px 24px" },
  saveBtn: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "12px 28px", boxShadow: "0 4px 16px rgba(99,102,241,0.4)" },
};
const S: Record<string, React.CSSProperties> = {
  topbar: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 },
  secTitle: { color: "#fff", fontSize: 22, fontWeight: 800, margin: "0 0 4px" }, secSub: { color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 },
  actions: { display: "flex", gap: 10 },
  resetBtn: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "9px 16px" },
  addBtn: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700, padding: "9px 18px", boxShadow: "0 4px 12px rgba(99,102,241,0.3)" },
  filterRow: { display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" },
  search: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: 13, outline: "none", padding: "9px 14px", flex: 1, minWidth: 180 },
  select: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: 13, outline: "none", padding: "9px 14px", cursor: "pointer" },
  tableWrap: { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "14px 16px", textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" },
  td: { padding: "13px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", verticalAlign: "middle" },
  cell: { display: "flex", alignItems: "center", gap: 12 }, thumb: { width: 60, height: 44, borderRadius: 8, objectFit: "cover", flexShrink: 0 },
  cellTitle: { color: "#e2e8f0", fontSize: 13, fontWeight: 600, margin: "0 0 3px" }, cellSub: { color: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace", margin: 0 },
  badge: { borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 700, display: "inline-block" },
  dateText: { color: "#cbd5e1", fontSize: 12 }, mutedText: { color: "rgba(255,255,255,0.45)", fontSize: 12 },
  featuredYes: { color: "#fbbf24", fontSize: 12, fontWeight: 700 }, featuredNo: { color: "rgba(255,255,255,0.3)", fontSize: 12 },
  actionBtns: { display: "flex", gap: 8 },
  editBtn: { background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 8, color: "#a5b4fc", cursor: "pointer", fontSize: 12, fontWeight: 600, padding: "6px 12px" },
  delBtn: { background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, color: "#fca5a5", cursor: "pointer", fontSize: 14, padding: "6px 10px" },
  confirmOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 },
  confirmBox: { background: "linear-gradient(160deg,#1e1b4b,#1a1a2e)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "40px 32px", textAlign: "center", maxWidth: 340, width: "100%", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "10px 24px" },
  delConfirmBtn: { background: "linear-gradient(135deg,#dc2626,#ef4444)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "10px 24px" },
};
