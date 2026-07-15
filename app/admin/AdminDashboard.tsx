"use client";

import { useState, useEffect, useCallback } from "react";
import type { Event } from "@/app/helper/eventsData";
import {
  getStoredEvents, upsertEvent, deleteStoredEvent, resetToDefaults,
} from "@/lib/eventsStore";
import EventFormModal from "./EventFormModal";
import NewsSection from "./NewsSection";
import FestivalSection from "./FestivalSection";
import VillageSection from "./VillageSection";

// ── Types ────────────────────────────────────────────────────────────────────
type Section = "events" | "news" | "festivals" | "village";

const NAV_ITEMS: { id: Section; icon: string; label: string; color: string }[] = [
  { id: "events",   icon: "📅", label: "Events",          color: "#6366f1" },
  { id: "news",     icon: "📰", label: "News",            color: "#3b82f6" },
  { id: "festivals",icon: "🎉", label: "Festivals",       color: "#f59e0b" },
  { id: "village",  icon: "🏡", label: "Village Info",    color: "#10b981" },
];

const CATEGORY_COLORS: Record<string, string> = {
  festival: "#f59e0b", panchayat: "#3b82f6", health: "#10b981", community: "#8b5cf6",
};
const CATEGORY_ICONS: Record<string, string> = {
  festival: "🎉", panchayat: "🏛️", health: "🏥", community: "👥",
};

// ── Main Dashboard ───────────────────────────────────────────────────────────
interface AdminDashboardProps { onLogout: () => void; }

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [section, setSection] = useState<Section>("events");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const showToast = (msg: string, type: "success" | "error" = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div style={D.shell}>
      {/* ── Sidebar ── */}
      <aside style={D.sidebar}>
        <div style={D.sideTop}>
          <div style={D.logoBox}>
            <div style={D.logoIcon}>🏡</div>
            <div>
              <p style={D.logoTitle}>Sarangpur</p> 
            </div>
          </div>

          <nav style={D.nav}>
            {NAV_ITEMS.map(item => (
              <div
                key={item.id}
                style={section === item.id ? { ...D.navItem, ...D.navItemActive, borderLeftColor: item.color } : D.navItem}
                onClick={() => setSection(item.id)}
              >
                <span style={D.navIcon}>{item.icon}</span>
                <span>{item.label}</span>
                {section === item.id && <span style={D.navDot}>•</span>}
              </div>
            ))}
          </nav>

          <div style={D.divider} />

          <div style={D.sideInfo}>
            <p style={D.sideInfoText}>🔐 Logged in as</p>
            <p style={D.sideInfoUser}>admin</p>
          </div>
        </div>

        <button style={D.logoutBtn} onClick={onLogout}>🚪 Logout</button>
      </aside>

      {/* ── Main Content ── */}
      <main style={D.main}>
        {/* Topbar */}
        <div style={D.topbar}>
          <div>
            <div style={D.breadcrumb}>
              <span style={D.breadHome}>Admin</span>
              <span style={D.breadSep}>›</span>
              <span style={D.breadCurrent}>{NAV_ITEMS.find(n => n.id === section)?.label}</span>
            </div>
            <h1 style={D.pageTitle}>{NAV_ITEMS.find(n => n.id === section)?.icon} {NAV_ITEMS.find(n => n.id === section)?.label} Management</h1>
          </div>
          <div style={D.dateChip}>
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
          </div>
        </div>

        {/* Section Content */}
        <div style={D.content}>
          {section === "events"    && <EventsSection showToast={showToast} />}
          {section === "news"      && <NewsSection showToast={showToast} />}
          {section === "festivals" && <FestivalSection showToast={showToast} />}
          {section === "village"   && <VillageSection showToast={showToast} />}
        </div>
      </main>

      {/* Toast */}
      {toast && (
        <div style={{ ...D.toast, background: toast.type === "success" ? "linear-gradient(135deg,#059669,#10b981)" : "linear-gradient(135deg,#dc2626,#ef4444)" }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

// ── Events Section (inline, reuses existing EventFormModal) ──────────────────
function EventsSection({ showToast }: { showToast: (m: string, t?: "success" | "error") => void }) {
  const [events, setEvents] = useState<Event[]>([]);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("all");
  const [editEvent, setEditEvent] = useState<Event | null | undefined>(undefined);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const load = useCallback(() => setEvents(getStoredEvents()), []);
  useEffect(() => { load(); }, [load]);

  const upcoming = events.filter(e => !e.isPast);
  const past = events.filter(e => e.isPast);
  const displayed = (tab === "upcoming" ? upcoming : past)
    .filter(e => filterCat === "all" || e.category === filterCat)
    .filter(e => !search || e.title.toLowerCase().includes(search.toLowerCase()) || e.location.toLowerCase().includes(search.toLowerCase()));

  const handleSave = (event: Event) => {
    upsertEvent(event); load(); setEditEvent(undefined);
    showToast(editEvent ? "Event updated! ✅" : "Event added! ✅");
  };
  const handleDelete = (id: number) => { deleteStoredEvent(id); load(); setDeleteId(null); showToast("Event deleted.", "error"); };

  return (
    <div>
      {/* Stats */}
      <div style={E.statsRow}>
        {[
          { label: "Total Events", value: events.length, icon: "🗓️", color: "#6366f1" },
          { label: "Upcoming",     value: upcoming.length, icon: "📅", color: "#10b981" },
          { label: "Past Events",  value: past.length,     icon: "📁", color: "#f59e0b" },
          { label: "Categories",   value: 4,               icon: "🏷️", color: "#ec4899" },
        ].map(s => (
          <div key={s.label} style={E.statCard}>
            <div style={{ ...E.statIcon, background: s.color + "22", color: s.color }}>{s.icon}</div>
            <div><p style={E.statValue}>{s.value}</p><p style={E.statLabel}>{s.label}</p></div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div style={E.controls}>
        <div style={E.tabs}>
          <button style={tab === "upcoming" ? E.tabActive : E.tab} onClick={() => setTab("upcoming")}>📅 Upcoming ({upcoming.length})</button>
          <button style={tab === "past" ? E.tabActive : E.tab} onClick={() => setTab("past")}>📁 Past ({past.length})</button>
        </div>
        <div style={E.filterRow}>
          <input style={E.search} placeholder="🔍 Search events..." value={search} onChange={e => setSearch(e.target.value)} />
          <select style={E.select} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
            <option value="all">All Categories</option>
            {["festival","panchayat","health","community"].map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
          </select>
          <button style={E.resetBtn} onClick={() => { resetToDefaults(); load(); showToast("Events reset."); }}>🔄 Reset</button>
          <button style={E.addBtn} onClick={() => setEditEvent(null)}>➕ Add Event</button>
        </div>
      </div>

      {/* Table */}
      <div style={E.tableWrap}>
        <table style={E.table}>
          <thead><tr>{["Event","Date & Time","Location","Category","RSVPs","Actions"].map(h => <th key={h} style={E.th}>{h}</th>)}</tr></thead>
          <tbody>
            {displayed.length === 0
              ? <tr><td colSpan={6} style={{ ...E.td, textAlign: "center", color: "rgba(255,255,255,0.4)", padding: 48 }}>No events found. <button style={E.inlineBtn} onClick={() => setEditEvent(null)}>Add one now</button></td></tr>
              : displayed.map((ev, i) => (
                <tr key={ev.id} style={{ background: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent" }}>
                  <td style={E.td}>
                    <div style={E.cell}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={ev.image} alt={ev.title} style={E.thumb} onError={e => (e.currentTarget.src = "https://via.placeholder.com/60x45?text=No+Img")} />
                      <div><p style={E.cellTitle}>{ev.title}</p><p style={E.cellSub}>/{ev.slug}</p></div>
                    </div>
                  </td>
                  <td style={E.td}><p style={E.dateText}>{formatDate(ev.date)}</p><p style={E.timeText}>⏰ {ev.time}</p></td>
                  <td style={E.td}><p style={E.locText}>📍 {ev.location}</p></td>
                  <td style={E.td}>
                    <span style={{ ...E.badge, background: CATEGORY_COLORS[ev.category] + "22", color: CATEGORY_COLORS[ev.category], border: `1px solid ${CATEGORY_COLORS[ev.category]}44` }}>
                      {CATEGORY_ICONS[ev.category]} {ev.category}
                    </span>
                  </td>
                  <td style={E.td}>
                    <div style={E.rsvpCell}>
                      <span style={E.rsvpNum}>{ev.rsvpCount}</span>
                      <div style={E.rsvpBar}><div style={{ ...E.rsvpFill, width: `${Math.min((ev.rsvpCount / 400) * 100, 100)}%`, background: CATEGORY_COLORS[ev.category] }} /></div>
                    </div>
                  </td>
                  <td style={E.td}>
                    <div style={E.actionBtns}>
                      <button style={E.editBtn} onClick={() => setEditEvent(ev)}>✏️ Edit</button>
                      <button style={E.delBtn} onClick={() => setDeleteId(ev.id)}>🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      <p style={E.countInfo}>Showing {displayed.length} of {tab === "upcoming" ? upcoming.length : past.length} {tab} events</p>

      {editEvent !== undefined && <EventFormModal event={editEvent} onSave={handleSave} onClose={() => setEditEvent(undefined)} />}

      {deleteId !== null && (
        <div style={E.confirmOverlay}><div style={E.confirmBox}>
          <p style={{ fontSize: 40, margin: "0 0 12px" }}>⚠️</p>
          <h3 style={{ color: "#fff", margin: "0 0 8px" }}>Delete Event?</h3>
          <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, margin: "0 0 24px" }}>This cannot be undone.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button style={E.cancelBtn} onClick={() => setDeleteId(null)}>Cancel</button>
            <button style={E.delConfirmBtn} onClick={() => handleDelete(deleteId)}>🗑️ Delete</button>
          </div>
        </div></div>
      )}
    </div>
  );
}

function formatDate(d: string) {
  try { return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }); }
  catch { return d; }
}

// ── Sidebar & Shell Styles ────────────────────────────────────────────────────
const D: Record<string, React.CSSProperties> = {
  shell: { display: "flex", minHeight: "100vh", background: "#0d0c1d", fontFamily: "'Segoe UI', Roboto, sans-serif" },
  sidebar: { width: 250, background: "linear-gradient(180deg,#16133a 0%,#0d0c1d 100%)", borderRight: "1px solid rgba(99,102,241,0.15)", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "24px 0", flexShrink: 0, position: "sticky", top: 0, height: "100vh", overflowY: "auto" },
  sideTop: { display: "flex", flexDirection: "column", gap: 28 },
  logoBox: { display: "flex", alignItems: "center", gap: 12, padding: "0 20px" },
  logoIcon: { fontSize: 26, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 12, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  logoTitle: { color: "#fff", fontWeight: 800, fontSize: 14, margin: 0, letterSpacing: "-0.3px" },
  logoSub: { color: "rgba(255,255,255,0.35)", fontSize: 10, margin: 0, letterSpacing: 1.5, textTransform: "uppercase" },
  nav: { display: "flex", flexDirection: "column", gap: 2, padding: "0 12px" },
  navItem: { display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", borderRadius: 12, color: "rgba(255,255,255,0.45)", fontSize: 14, cursor: "pointer", transition: "all 0.2s", borderLeft: "3px solid transparent" },
  navItemActive: { color: "#fff", background: "rgba(99,102,241,0.15)", fontWeight: 700 },
  navIcon: { fontSize: 16, flexShrink: 0 },
  navDot: { marginLeft: "auto", color: "#6366f1", fontSize: 20 },
  divider: { height: 1, background: "rgba(255,255,255,0.07)", margin: "0 20px" },
  sideInfo: { padding: "0 20px" },
  sideInfoText: { color: "rgba(255,255,255,0.3)", fontSize: 10, textTransform: "uppercase", letterSpacing: 1, margin: "0 0 4px" },
  sideInfoUser: { color: "#a5b4fc", fontWeight: 700, fontSize: 14, margin: 0 },
  logoutBtn: { margin: "0 12px", background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 10, color: "#fca5a5", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "10px 16px", textAlign: "left" },
  main: { flex: 1, overflowY: "auto", overflowX: "hidden" },
  topbar: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", padding: "28px 32px 0", marginBottom: 28 },
  breadcrumb: { display: "flex", alignItems: "center", gap: 8, marginBottom: 8 },
  breadHome: { color: "rgba(255,255,255,0.3)", fontSize: 12 },
  breadSep: { color: "rgba(255,255,255,0.2)", fontSize: 14 },
  breadCurrent: { color: "#a5b4fc", fontSize: 12, fontWeight: 600 },
  pageTitle: { color: "#fff", fontSize: 24, fontWeight: 800, margin: 0, letterSpacing: "-0.5px" },
  dateChip: { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, color: "rgba(255,255,255,0.4)", fontSize: 12, padding: "8px 14px" },
  content: { padding: "0 32px 48px" },
  toast: { position: "fixed", bottom: 28, right: 28, borderRadius: 12, color: "#fff", fontSize: 14, fontWeight: 600, padding: "14px 22px", boxShadow: "0 8px 24px rgba(0,0,0,0.3)", zIndex: 2000 },
};

// ── Events Section Styles ─────────────────────────────────────────────────────
const E: Record<string, React.CSSProperties> = {
  statsRow: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 24 },
  statCard: { background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "18px 16px", display: "flex", alignItems: "center", gap: 14 },
  statIcon: { width: 44, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 },
  statValue: { color: "#fff", fontSize: 24, fontWeight: 800, margin: "0 0 2px" },
  statLabel: { color: "rgba(255,255,255,0.4)", fontSize: 11, margin: 0, fontWeight: 500 },
  controls: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 12 },
  tabs: { display: "flex", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 4, gap: 4 },
  tab: { background: "none", border: "none", borderRadius: 8, color: "rgba(255,255,255,0.5)", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "8px 16px" },
  tabActive: { background: "rgba(99,102,241,0.25)", border: "none", borderRadius: 8, color: "#a5b4fc", cursor: "pointer", fontSize: 13, fontWeight: 700, padding: "8px 16px" },
  filterRow: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },
  search: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: 13, outline: "none", padding: "9px 14px", width: 190 },
  select: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, color: "#fff", fontSize: 13, outline: "none", padding: "9px 14px", cursor: "pointer" },
  resetBtn: { background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13, fontWeight: 600, padding: "9px 16px" },
  addBtn: { background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 13, fontWeight: 700, padding: "9px 18px", boxShadow: "0 4px 12px rgba(99,102,241,0.3)" },
  tableWrap: { background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { color: "rgba(255,255,255,0.4)", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", padding: "14px 16px", textAlign: "left", borderBottom: "1px solid rgba(255,255,255,0.07)", background: "rgba(255,255,255,0.03)" },
  td: { padding: "13px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", verticalAlign: "middle" },
  cell: { display: "flex", alignItems: "center", gap: 12 },
  thumb: { width: 58, height: 42, borderRadius: 8, objectFit: "cover", flexShrink: 0 },
  cellTitle: { color: "#e2e8f0", fontSize: 13, fontWeight: 600, margin: "0 0 3px" },
  cellSub: { color: "rgba(255,255,255,0.3)", fontSize: 11, fontFamily: "monospace", margin: 0 },
  dateText: { color: "#cbd5e1", fontSize: 13, fontWeight: 500, margin: "0 0 3px" },
  timeText: { color: "rgba(255,255,255,0.4)", fontSize: 12, margin: 0 },
  locText: { color: "rgba(255,255,255,0.6)", fontSize: 12, margin: 0 },
  badge: { borderRadius: 20, padding: "4px 10px", fontSize: 11, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 4, textTransform: "capitalize" },
  rsvpCell: { display: "flex", flexDirection: "column", gap: 5 },
  rsvpNum: { color: "#fff", fontWeight: 700, fontSize: 14 },
  rsvpBar: { height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 2, width: 70 },
  rsvpFill: { height: "100%", borderRadius: 2 },
  actionBtns: { display: "flex", gap: 8 },
  editBtn: { background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", borderRadius: 8, color: "#a5b4fc", cursor: "pointer", fontSize: 12, fontWeight: 600, padding: "6px 12px" },
  delBtn: { background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 8, color: "#fca5a5", cursor: "pointer", fontSize: 14, padding: "6px 10px" },
  inlineBtn: { background: "none", border: "none", color: "#a5b4fc", cursor: "pointer", fontSize: 14, fontWeight: 600, textDecoration: "underline", padding: 0 },
  countInfo: { color: "rgba(255,255,255,0.3)", fontSize: 12, marginTop: 10, textAlign: "right" },
  confirmOverlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 999 },
  confirmBox: { background: "linear-gradient(160deg,#1e1b4b,#1a1a2e)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: "40px 32px", textAlign: "center", maxWidth: 340, width: "100%", boxShadow: "0 32px 80px rgba(0,0,0,0.5)" },
  cancelBtn: { background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 10, color: "rgba(255,255,255,0.7)", cursor: "pointer", fontSize: 14, fontWeight: 600, padding: "10px 24px" },
  delConfirmBtn: { background: "linear-gradient(135deg,#dc2626,#ef4444)", border: "none", borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 700, padding: "10px 24px" },
};
