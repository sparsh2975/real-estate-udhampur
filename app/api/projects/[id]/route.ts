import { NextRequest, NextResponse } from "next/server";
import { deleteProject, updateProject } from "@/lib/db";
import { isAuthed } from "@/lib/auth";

function errorMessage(err: unknown, fallback: string) {
  return err instanceof Error ? err.message : fallback;
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAuthed()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, description, lat, lng, address, image } = body;
  const patch: Record<string, unknown> = {};
  if (typeof name === "string") patch.name = name.trim();
  if (typeof description === "string") patch.description = description.trim();
  if (typeof lat === "number" && !Number.isNaN(lat)) patch.lat = lat;
  if (typeof lng === "number" && !Number.isNaN(lng)) patch.lng = lng;
  if (typeof address === "string") patch.address = address;
  if (typeof image === "string") patch.image = image;

  try {
    const project = await updateProject(params.id, patch);
    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (err) {
    return NextResponse.json(
      { error: errorMessage(err, "Couldn't update the project.") },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAuthed()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const ok = await deleteProject(params.id);
    if (!ok) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: errorMessage(err, "Couldn't delete the project.") },
      { status: 500 }
    );
  }
}
