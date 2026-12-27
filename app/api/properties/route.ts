import { NextRequest, NextResponse } from "next/server";
import { createProperty, listProperties } from "@/lib/db";
import { isAuthed } from "@/lib/auth";

const SIZE_CATEGORIES = ["under-5", "5-10", "10-plus"];
const STATUSES = ["Available", "Reserved", "Sold"];

export async function GET() {
  try {
    const properties = await listProperties();
    return NextResponse.json({ properties });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Couldn't load properties.";
    return NextResponse.json({ error: message, properties: [] }, { status: 500 });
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

  if (typeof projectId !== "string" || !projectId) {
    return NextResponse.json({ error: "A project is required" }, { status: 400 });
  }
  if (typeof title !== "string" || !title.trim()) {
    return NextResponse.json({ error: "A title is required" }, { status: 400 });
  }
  if (!SIZE_CATEGORIES.includes(sizeCategory)) {
    return NextResponse.json({ error: "Invalid size category" }, { status: 400 });
  }
  if (!STATUSES.includes(status)) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  try {
    const property = await createProperty({
      projectId,
      title: title.trim(),
      sizeCategory,
      sizeLabel: typeof sizeLabel === "string" ? sizeLabel.trim() : "",
      location: typeof location === "string" ? location.trim() : "",
      status,
      image: typeof image === "string" ? image : undefined,
      lat: typeof lat === "number" && !Number.isNaN(lat) ? lat : undefined,
      lng: typeof lng === "number" && !Number.isNaN(lng) ? lng : undefined,
      address: typeof address === "string" ? address : undefined,
      price: typeof price === "string" ? price.trim() : undefined,
    });
    return NextResponse.json({ property }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Couldn't save the plot.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
