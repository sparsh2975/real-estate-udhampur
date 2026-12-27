"use client";

import { useState } from "react";
import type { Project } from "@/lib/db";
import LocationPicker from "./LocationPicker";
import ImageUploader from "./ImageUploader";

type Props = {
  initial?: Project | null;
  onSaved: (project: Project) => void;
  onCancel: () => void;
};

const DEFAULT_CENTER = { lat: 32.916, lng: 75.1419 }; // Udhampur

export default function ProjectForm({ initial, onSaved, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [address, setAddress] = useState(initial?.address ?? "");
  const [lat, setLat] = useState(initial?.lat ?? DEFAULT_CENTER.lat);
  const [lng, setLng] = useState(initial?.lng ?? DEFAULT_CENTER.lng);
  const [image, setImage] = useState(initial?.image ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload = { name, description, address, lat, lng, image };
      const res = await fetch(
        initial ? `/api/projects/${initial.id}` : "/api/projects",
        {
          method: initial ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Couldn't save the project.");
        return;
      }
      onSaved(data.project);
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
        {initial ? "Edit project" : "Add a project"}
      </h3>

      <label className="block text-[13px] text-sage">
        Project name
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Real Estate Udhampur — Phase 2"
          className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white placeholder:text-sage/50 focus:border-gold"
        />
      </label>

      <label className="block text-[13px] text-sage">
        Description
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white focus:border-gold"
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
          {saving ? "Saving…" : "Save project"}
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
