"use client";

import { useState } from "react";
import type { Project, Property } from "@/lib/db";
import LocationPicker from "./LocationPicker";
import ImageUploader from "./ImageUploader";

type Props = {
  initial?: Property | null;
  projects: Project[];
  defaultProjectId?: string;
  onSaved: (property: Property) => void;
  onCancel: () => void;
};

const DEFAULT_CENTER = { lat: 32.916, lng: 75.1419 }; // Udhampur

export default function PropertyForm({
  initial,
  projects,
  defaultProjectId,
  onSaved,
  onCancel,
}: Props) {
  const [projectId, setProjectId] = useState(
    initial?.projectId ?? defaultProjectId ?? projects[0]?.id ?? ""
  );
  const [title, setTitle] = useState(initial?.title ?? "");
  const [sizeCategory, setSizeCategory] = useState<Property["sizeCategory"]>(
    initial?.sizeCategory ?? "5-10"
  );
  const [sizeLabel, setSizeLabel] = useState(initial?.sizeLabel ?? "");
  const [location, setLocation] = useState(initial?.location ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [status, setStatus] = useState<Property["status"]>(
    initial?.status ?? "Available"
  );
  const [price, setPrice] = useState(initial?.price ?? "");
  const [image, setImage] = useState(initial?.image ?? "");
  const [lat, setLat] = useState(initial?.lat ?? DEFAULT_CENTER.lat);
  const [lng, setLng] = useState(initial?.lng ?? DEFAULT_CENTER.lng);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectId) {
      setError("Add a project first — every plot belongs to one.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const payload = {
        projectId,
        title,
        sizeCategory,
        sizeLabel,
        location,
        status,
        price,
        image,
        lat,
        lng,
        address,
      };
      const res = await fetch(
        initial ? `/api/properties/${initial.id}` : "/api/properties",
        {
          method: initial ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Couldn't save the plot.");
        return;
      }
      onSaved(data.property);
    } catch {
      setError("Couldn't reach the server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 border border-gold/25 bg-forest-light/20 p-6"
    >
      <h3 className="font-serif text-lg text-warm-white">
        {initial ? "Edit plot" : "Add a plot"}
      </h3>

      <label className="block text-[13px] text-sage">
        Project
        <select
          required
          value={projectId}
          onChange={(e) => setProjectId(e.target.value)}
          className="mt-1 w-full border border-warm-white/25 bg-forest-deep px-3 py-2 text-warm-white focus:border-gold"
        >
          <option value="" disabled>
            Select a project…
          </option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-[13px] text-sage">
        Title
        <input
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Plot A-12"
          className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white placeholder:text-sage/50 focus:border-gold"
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="block text-[13px] text-sage">
          Size category
          <select
            value={sizeCategory}
            onChange={(e) =>
              setSizeCategory(e.target.value as Property["sizeCategory"])
            }
            className="mt-1 w-full border border-warm-white/25 bg-forest-deep px-3 py-2 text-warm-white focus:border-gold"
          >
            <option value="under-5">Under 5 Marla</option>
            <option value="5-10">5–10 Marla</option>
            <option value="10-plus">10+ Marla</option>
          </select>
        </label>
        <label className="block text-[13px] text-sage">
          Size label (shown on the card)
          <input
            value={sizeLabel}
            onChange={(e) => setSizeLabel(e.target.value)}
            placeholder="7 Marla"
            className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white placeholder:text-sage/50 focus:border-gold"
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="block text-[13px] text-sage">
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Property["status"])}
            className="mt-1 w-full border border-warm-white/25 bg-forest-deep px-3 py-2 text-warm-white focus:border-gold"
          >
            <option value="Available">Available</option>
            <option value="Reserved">Reserved</option>
            <option value="Sold">Sold</option>
          </select>
        </label>
        <label className="block text-[13px] text-sage">
          Price (optional)
          <input
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="₹ 18,00,000"
            className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white placeholder:text-sage/50 focus:border-gold"
          />
        </label>
      </div>

      <label className="block text-[13px] text-sage">
        Location label (shown on the card)
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Sector A, Udhampur"
          className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white placeholder:text-sage/50 focus:border-gold"
        />
      </label>

      <LocationPicker
        lat={lat}
        lng={lng}
        address={address}
        onChange={(next) => {
          setLat(next.lat);
          setLng(next.lng);
          if (next.address !== undefined) setAddress(next.address);
        }}
      />

      <ImageUploader value={image} onChange={setImage} />

      {error && <p className="text-[13px] text-red-300">{error}</p>}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-gold px-6 py-2.5 text-[14px] font-medium text-forest-deep transition-colors hover:bg-gold-light disabled:opacity-60"
        >
          {saving ? "Saving…" : "Save plot"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-full border border-warm-white/25 px-6 py-2.5 text-[14px] text-warm-white transition-colors hover:border-warm-white"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
