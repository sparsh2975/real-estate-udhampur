import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabaseAdmin";

const ALLOWED_EXT = /^\.(jpg|jpeg|png|webp|gif)$/i;
const MAX_BYTES = 8 * 1024 * 1024; // 8MB
const BUCKET = "listings";

export async function POST(request: NextRequest) {
  if (!isAuthed()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase isn't configured, so image uploads aren't available. Add SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to .env.local, or paste an image URL instead.",
      },
      { status: 500 }
    );
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "Only image files are allowed" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Image must be under 8MB" }, { status: 400 });
  }

  const ext = path.extname(file.name).toLowerCase();
  const safeExt = ALLOWED_EXT.test(ext) ? ext : ".jpg";
  const filename = `${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}${safeExt}`;

  const bytes = Buffer.from(await file.arrayBuffer());
  const supabase = getSupabase();

  const { error: uploadError } = await supabase.storage
    .from(BUCKET)
    .upload(filename, bytes, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json(
      {
        error: `Upload failed: ${uploadError.message}. Make sure a public bucket named "${BUCKET}" exists in your Supabase project (see the README).`,
      },
      { status: 500 }
    );
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
  return NextResponse.json({ path: data.publicUrl });
}
