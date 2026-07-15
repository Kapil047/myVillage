"use client";

import { useState, useEffect } from "react";
import type { Event } from "@/app/helper/eventsData";
import { generateId, generateSlug } from "@/lib/eventsStore";

interface EventFormModalProps {
  event?: Event | null;
  onSave: (event: Event) => void;
  onClose: () => void;
}

const CATEGORIES = ["festival", "panchayat", "health", "community"] as const;

const EMPTY: Omit<Event, "id"> = {
  slug: "",
  title: "",
  date: "",
  time: "",
  location: "",
  description: "",
  image: "",
  category: "community",
  rsvpCount: 0,
  isPast: false,
};

export default function EventFormModal({ event, onSave, onClose }: EventFormModalProps) {
  const isEdit = !!event;
  const [form, setForm] = useState<Omit<Event, "id">>(
    event ? { ...event } : { ...EMPTY }
  );
  const [errors, setErrors] = useState<Partial<Record<keyof Event, string>>>({});
  const [saving, setSaving] = useState(false);

  // Auto-generate slug when title changes (only for new events)
  useEffect(() => {
    if (!isEdit && form.title) {
      setForm((f) => ({ ...f, slug: generateSlug(f.title) }));
    }
  }, [form.title, isEdit]);

  const set = (key: keyof typeof EMPTY, value: string | number | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validate = (): boolean => {
    const e: typeof errors = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.date) e.date = "Date is required";
    if (!form.time.trim()) e.time = "Time is required";
    if (!form.location.trim()) e.location = "Location is required";
    if (!form.description.trim()) e.description = "Description is required";
    if (!form.image.trim()) e.image = "Image URL is required";
    if (!form.slug.trim()) e.slug = "Slug is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    setTimeout(() => {
      const saved: Event = {
        ...form,
        id: isEdit ? event!.id : generateId(),
        rsvpCount: Number(form.rsvpCount) || 0,
      };
      onSave(saved);
      setSaving(false);
    }, 400);
  };

  return (
    <div style={S.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={S.modal}>
        {/* Header */}
        <div style={S.header}>
          <div>
            <h2 style={S.modalTitle}>{isEdit ? "✏️ Edit Event" : "➕ Add New Event"}</h2>
            <p style={S.modalSub}>Fill in the details below</p>
          </div>
          <button style={S.closeBtn} onClick={onClose} title="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} style={S.form}>
          <div style={S.grid2}>
            <Field label="Event Title *" error={errors.title}>
              <input
                style={err(errors.title)}
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="e.g. Holi Celebration"
              />
            </Field>
            <Field label="Slug *" error={errors.slug}>
              <input
                style={err(errors.slug)}
                value={form.slug}
                onChange={(e) => set("slug", e.target.value)}
                placeholder="auto-generated from title"
              />
            </Field>
          </div>

          <div style={S.grid2}>
            <Field label="Date *" error={errors.date}>
              <input
                type="date"
                style={err(errors.date)}
                value={form.date}
                onChange={(e) => set("date", e.target.value)}
              />
            </Field>
            <Field label="Time *" error={errors.time}>
              <input
                style={err(errors.time)}
                value={form.time}
                onChange={(e) => set("time", e.target.value)}
                placeholder="e.g. 09:00 AM"
              />
            </Field>
          </div>

          <div style={S.grid2}>
            <Field label="Category *">
              <select
                style={S.input}
                value={form.category}
                onChange={(e) => set("category", e.target.value as Event["category"])}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="RSVP Count">
              <input
                type="number"
                style={S.input}
                value={form.rsvpCount}
                min={0}
                onChange={(e) => set("rsvpCount", Number(e.target.value))}
              />
            </Field>
          </div>

          <Field label="Location *" error={errors.location}>
            <input
              style={err(errors.location)}
              value={form.location}
              onChange={(e) => set("location", e.target.value)}
              placeholder="e.g. Sarangpur Village Ground"
            />
          </Field>

          <Field label="Image URL *" error={errors.image}>
            <input
              style={err(errors.image)}
              value={form.image}
              onChange={(e) => set("image", e.target.value)}
              placeholder="https://images.unsplash.com/..."
            />
          </Field>

          {form.image && (
            <div style={S.previewWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={form.image}
                alt="preview"
                style={S.preview}
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
            </div>
          )}

          <Field label="Description *" error={errors.description}>
            <textarea
              style={{ ...S.input, minHeight: 90, resize: "vertical" }}
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="Brief description of the event..."
            />
          </Field>

          {/* Past / Upcoming toggle */}
          <div style={S.toggleRow}>
            <span style={S.toggleLabel}>Event Status</span>
            <label style={S.toggleSwitch}>
              <input
                type="checkbox"
                checked={!!form.isPast}
                onChange={(e) => set("isPast", e.target.checked)}
                style={{ display: "none" }}
              />
              <span style={{
                ...S.track,
                background: form.isPast ? "#6366f1" : "rgba(99,102,241,0.2)",
              }}>
                <span style={{
                  ...S.thumb,
                  transform: form.isPast ? "translateX(20px)" : "translateX(0)",
                }} />
              </span>
              <span style={S.toggleText}>
                {form.isPast ? "📁 Past Event" : "📅 Upcoming Event"}
              </span>
            </label>
          </div>

          <div style={S.actions}>
            <button type="button" style={S.cancelBtn} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" style={S.saveBtn} disabled={saving}>
              {saving ? "Saving..." : isEdit ? "💾 Save Changes" : "✅ Add Event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={S.label}>{label}</label>
      {children}
      {error && <span style={S.errorText}>{error}</span>}
    </div>
  );
}

const base: React.CSSProperties = {
  background: "rgba(255,255,255,0.06)",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 10,
  padding: "11px 14px",
  color: "#fff",
  fontSize: 14,
  outline: "none",
  width: "100%",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

const errStyle: React.CSSProperties = {
  ...base,
  border: "1px solid rgba(239,68,68,0.5)",
};

const err = (e?: string) => (e ? errStyle : base);

const S: Record<string, React.CSSProperties> = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.7)",
    backdropFilter: "blur(4px)",
    WebkitBackdropFilter: "blur(4px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    padding: 16,
  },
  modal: {
    background: "linear-gradient(160deg, #1e1b4b 0%, #1a1a2e 100%)",
    border: "1px solid rgba(99,102,241,0.25)",
    borderRadius: 20,
    width: "100%",
    maxWidth: 680,
    maxHeight: "90vh",
    overflowY: "auto",
    boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: "28px 28px 20px",
    borderBottom: "1px solid rgba(255,255,255,0.08)",
  },
  modalTitle: { color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 4px" },
  modalSub: { color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 },
  closeBtn: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8,
    color: "#fff",
    cursor: "pointer",
    fontSize: 16,
    padding: "6px 12px",
    lineHeight: 1,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: "24px 28px 28px",
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 16,
  },
  label: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 12,
    fontWeight: 600,
    letterSpacing: 0.5,
  },
  input: { ...base },
  errorText: { color: "#fca5a5", fontSize: 11 },
  previewWrap: {
    borderRadius: 10,
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.1)",
    maxHeight: 150,
  },
  preview: { width: "100%", height: 150, objectFit: "cover", display: "block" },
  toggleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 12,
    padding: "12px 16px",
  },
  toggleLabel: { color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 600 },
  toggleSwitch: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    cursor: "pointer",
  },
  track: {
    width: 44,
    height: 24,
    borderRadius: 12,
    display: "flex",
    alignItems: "center",
    padding: "0 2px",
    transition: "background 0.3s",
    flexShrink: 0,
  },
  thumb: {
    width: 20,
    height: 20,
    borderRadius: "50%",
    background: "#fff",
    transition: "transform 0.3s",
    boxShadow: "0 2px 4px rgba(0,0,0,0.3)",
  },
  toggleText: { color: "#fff", fontSize: 13, fontWeight: 600 },
  actions: {
    display: "flex",
    gap: 12,
    justifyContent: "flex-end",
    marginTop: 8,
    paddingTop: 16,
    borderTop: "1px solid rgba(255,255,255,0.08)",
  },
  cancelBtn: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 10,
    color: "rgba(255,255,255,0.7)",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 600,
    padding: "12px 24px",
  },
  saveBtn: {
    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
    border: "none",
    borderRadius: 10,
    color: "#fff",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
    padding: "12px 28px",
    boxShadow: "0 4px 16px rgba(99,102,241,0.4)",
  },
};
