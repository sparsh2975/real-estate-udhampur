import { NextRequest, NextResponse } from "next/server";
import { deleteProperty, updateProperty } from "@/lib/db";
import { isAuthed } from "@/lib/auth";

const SIZE_CATEGORIES = ["under-5", "5-10", "10-plus"];
const STATUSES = ["Available", "Reserved", "Sold"];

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

  const {
    projectId,
    title,
    sizeCategory,
    sizeLabel,
    location,
    status,
    image,
    lat,
    lng,
    address,
    price,
  } = body;

  const patch: Record<string, unknown> = {};
  if (typeof projectId === "string" && projectId) patch.projectId = projectId;
  if (typeof title === "string") patch.title = title.trim();
  if (SIZE_CATEGORIES.includes(sizeCategory)) patch.sizeCategory = sizeCategory;
  if (typeof sizeLabel === "string") patch.sizeLabel = sizeLabel.trim();
  if (typeof location === "string") patch.location = location.trim();
  if (STATUSES.includes(status)) patch.status = status;
  if (typeof image === "string") patch.image = image;
  if (typeof lat === "number" && !Number.isNaN(lat)) patch.lat = lat;
  if (typeof lng === "number" && !Number.isNaN(lng)) patch.lng = lng;
  if (typeof address === "string") patch.address = address;
  if (typeof price === "string") patch.price = price.trim();

  try {
    const property = await updateProperty(params.id, patch);
    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 });
    }
    return NextResponse.json({ property });
  } catch (err) {
    return NextResponse.json(
      { error: errorMessage(err, "Couldn't update the plot.") },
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
    const ok = await deleteProperty(params.id);
    if (!ok) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: errorMessage(err, "Couldn't delete the plot.") },
      { status: 500 }
    );
  }
}
