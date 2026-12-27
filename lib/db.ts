import { getSupabase, isSupabaseConfigured } from "./supabaseAdmin";

export type Project = {
  id: string;
  name: string;
  description: string;
  lat: number;
  lng: number;
  address?: string;
  image?: string;
  isDemo?: boolean;
};

export type Property = {
  id: string;
  projectId: string;
  title: string;
  sizeCategory: "under-5" | "5-10" | "10-plus";
  sizeLabel: string;
  location: string;
  status: "Available" | "Reserved" | "Sold";
  image?: string;
  lat?: number;
  lng?: number;
  address?: string;
  price?: string;
  isDemo?: boolean;
};

// --- row <-> app-type mapping (Postgres convention is snake_case; our
// TS types stay camelCase so nothing else in the app had to change) ---

type ProjectRow = {
  id: string;
  name: string;
  description: string | null;
  lat: number;
  lng: number;
  address: string | null;
  image: string | null;
  is_demo: boolean | null;
};

type PropertyRow = {
  id: string;
  project_id: string;
  title: string;
  size_category: Property["sizeCategory"];
  size_label: string | null;
  location: string | null;
  status: Property["status"];
  image: string | null;
  lat: number | null;
  lng: number | null;
  address: string | null;
  price: string | null;
  is_demo: boolean | null;
};

function rowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    name: row.name,
    description: row.description ?? "",
    lat: row.lat,
    lng: row.lng,
    address: row.address ?? undefined,
    image: row.image ?? undefined,
    isDemo: row.is_demo ?? false,
  };
}

function rowToProperty(row: PropertyRow): Property {
  return {
    id: row.id,
    projectId: row.project_id,
    title: row.title,
    sizeCategory: row.size_category,
    sizeLabel: row.size_label ?? "",
    location: row.location ?? "",
    status: row.status,
    image: row.image ?? undefined,
    lat: row.lat ?? undefined,
    lng: row.lng ?? undefined,
    address: row.address ?? undefined,
    price: row.price ?? undefined,
    isDemo: row.is_demo ?? false,
  };
}

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 8)}`;
}

// --- Projects ---

export async function listProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await getSupabase()
    .from("projects")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data as ProjectRow[]).map(rowToProject);
}

export async function createProject(
  input: Omit<Project, "id" | "isDemo">
): Promise<Project> {
  const row = {
    id: makeId("project"),
    name: input.name,
    description: input.description,
    lat: input.lat,
    lng: input.lng,
    address: input.address ?? null,
    image: input.image ?? null,
    is_demo: false,
  };
  const { data, error } = await getSupabase()
    .from("projects")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  return rowToProject(data as ProjectRow);
}

export async function updateProject(
  id: string,
  input: Partial<Omit<Project, "id">>
): Promise<Project | null> {
  const patch: Record<string, unknown> = {};
  if (input.name !== undefined) patch.name = input.name;
  if (input.description !== undefined) patch.description = input.description;
  if (input.lat !== undefined) patch.lat = input.lat;
  if (input.lng !== undefined) patch.lng = input.lng;
  if (input.address !== undefined) patch.address = input.address;
  if (input.image !== undefined) patch.image = input.image;

  const { data, error } = await getSupabase()
    .from("projects")
    .update(patch)
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) throw error;
  return data ? rowToProject(data as ProjectRow) : null;
}

export async function deleteProject(id: string): Promise<boolean> {
  // properties.project_id has ON DELETE CASCADE in schema.sql, so this
  // also removes that project's plots.
  const { error, count } = await getSupabase()
    .from("projects")
    .delete({ count: "exact" })
    .eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}

// --- Properties ---

export async function listProperties(): Promise<Property[]> {
  if (!isSupabaseConfigured()) return [];
  const { data, error } = await getSupabase()
    .from("properties")
    .select("*")
    .order("created_at", { ascending: true });
  if (error) throw error;
  return (data as PropertyRow[]).map(rowToProperty);
}

export async function createProperty(
  input: Omit<Property, "id" | "isDemo">
): Promise<Property> {
  const row = {
    id: makeId("plot"),
    project_id: input.projectId,
    title: input.title,
    size_category: input.sizeCategory,
    size_label: input.sizeLabel,
    location: input.location,
    status: input.status,
    image: input.image ?? null,
    lat: input.lat ?? null,
    lng: input.lng ?? null,
    address: input.address ?? null,
    price: input.price ?? null,
    is_demo: false,
  };
  const { data, error } = await getSupabase()
    .from("properties")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  return rowToProperty(data as PropertyRow);
}

export async function updateProperty(
  id: string,
  input: Partial<Omit<Property, "id">>
): Promise<Property | null> {
  const patch: Record<string, unknown> = {};
  if (input.projectId !== undefined) patch.project_id = input.projectId;
  if (input.title !== undefined) patch.title = input.title;
  if (input.sizeCategory !== undefined) patch.size_category = input.sizeCategory;
  if (input.sizeLabel !== undefined) patch.size_label = input.sizeLabel;
  if (input.location !== undefined) patch.location = input.location;
  if (input.status !== undefined) patch.status = input.status;
  if (input.image !== undefined) patch.image = input.image;
  if (input.lat !== undefined) patch.lat = input.lat;
  if (input.lng !== undefined) patch.lng = input.lng;
  if (input.address !== undefined) patch.address = input.address;
  if (input.price !== undefined) patch.price = input.price;

  const { data, error } = await getSupabase()
    .from("properties")
    .update(patch)
    .eq("id", id)
    .select()
    .maybeSingle();
  if (error) throw error;
  return data ? rowToProperty(data as PropertyRow) : null;
}

export async function deleteProperty(id: string): Promise<boolean> {
  const { error, count } = await getSupabase()
    .from("properties")
    .delete({ count: "exact" })
    .eq("id", id);
  if (error) throw error;
  return (count ?? 0) > 0;
}
