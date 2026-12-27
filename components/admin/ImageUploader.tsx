"use client";

import { useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";

type Props = {
  value: string;
  onChange: (path: string) => void;
};

export default function ImageUploader({ value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed.");
        return;
      }
      onChange(data.path);
    } catch {
      setError("Couldn't reach the server to upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="mb-1 block text-[13px] text-sage">Photo</label>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center overflow-hidden border border-warm-white/20 bg-forest-deep/40">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus size={20} className="text-sage/50" />
          )}
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 border border-gold/40 px-4 py-2 text-[13px] text-warm-white transition-colors hover:border-gold">
          {uploading ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <ImagePlus size={14} />
          )}
          {uploading ? "Uploading…" : "Upload image"}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFile(file);
              e.target.value = "";
            }}
          />
        </label>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/uploads/your-image.jpg or a full image URL"
        className="w-full border border-warm-white/25 bg-transparent px-3 py-2 text-[13px] text-warm-white placeholder:text-sage/50 focus:border-gold"
      />
      {error && <p className="text-[12px] text-red-300">{error}</p>}
    </div>
  );
}
