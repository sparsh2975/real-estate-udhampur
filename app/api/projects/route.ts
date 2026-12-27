import { NextRequest, NextResponse } from "next/server";
import { createProject, listProjects } from "@/lib/db";
import { isAuthed } from "@/lib/auth";

export async function GET() {
  try {
    const projects = await listProjects();
    return NextResponse.json({ projects });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Couldn't load projects.";
    return NextResponse.json({ error: message, projects: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthed()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { name, description, lat, lng, address, image } = body;

  if (typeof name !== "string" || !name.trim()) {
    return NextResponse.json({ error: "A project name is required" }, { status: 400 });
  }
  if (typeof lat !== "number" || typeof lng !== "number" || Number.isNaN(lat) || Number.isNaN(lng)) {
    return NextResponse.json({ error: "A valid location (lat/lng) is required" }, { status: 400 });
  }

  try {
    const project = await createProject({
      name: name.trim(),
      description: typeof description === "string" ? description.trim() : "",
      lat,
      lng,
      address: typeof address === "string" ? address : undefined,
      image: typeof image === "string" ? image : undefined,
    });
    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Couldn't save the project.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
