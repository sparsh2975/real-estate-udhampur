"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  LogOut,
  MapPin,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import type { Project, Property } from "@/lib/db";
import ProjectForm from "./ProjectForm";
import PropertyForm from "./PropertyForm";

type ConfirmTarget =
  | { kind: "project"; id: string }
  | { kind: "property"; id: string }
  | null;

export default function AdminDashboard() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [editingProject, setEditingProject] = useState<Project | null | undefined>(
    undefined
  );
  const [editingProperty, setEditingProperty] = useState<
    Property | null | undefined
  >(undefined);
  const [confirmTarget, setConfirmTarget] = useState<ConfirmTarget>(null);

  const loadAll = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const [pRes, plRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/properties"),
      ]);
      const pData = await pRes.json();
      const plData = await plRes.json();
      setProjects(pData.projects ?? []);
      setProperties(plData.properties ?? []);
    } catch {
      setLoadError("Couldn't load data from the server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  const confirmDelete = async () => {
    if (!confirmTarget) return;
    const { kind, id } = confirmTarget;
    const url = kind === "project" ? `/api/projects/${id}` : `/api/properties/${id}`;
    await fetch(url, { method: "DELETE" });
    setConfirmTarget(null);
    loadAll();
  };

  const projectName = (id: string) =>
    projects.find((p) => p.id === id)?.name ?? "Unknown project";

  return (
    <main className="min-h-screen bg-forest-deep px-6 py-12 text-warm-white md:px-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[12px] tracking-[0.18em] text-gold">ADMIN</p>
            <h1 className="font-serif text-3xl">Real Estate Udhampur</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-full border border-warm-white/25 px-4 py-2 text-[14px] transition-colors hover:border-gold"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>

        {loadError && (
          <p className="mb-6 border border-red-400/40 bg-red-400/10 px-4 py-3 text-[14px] text-red-200">
            {loadError}
          </p>
        )}

        {/* Projects */}
        <section className="mb-16">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-serif text-xl">
              <Building2 size={18} className="text-gold" /> Projects
            </h2>
            {editingProject === undefined && (
              <button
                onClick={() => setEditingProject(null)}
                className="flex items-center gap-1.5 rounded-full border border-gold/50 px-4 py-2 text-[13px] text-gold transition-colors hover:bg-gold hover:text-forest-deep"
              >
                <Plus size={14} /> Add project
              </button>
            )}
          </div>

          {editingProject !== undefined && (
            <div className="mb-6">
              <ProjectForm
                initial={editingProject}
                onCancel={() => setEditingProject(undefined)}
                onSaved={() => {
                  setEditingProject(undefined);
                  loadAll();
                }}
              />
            </div>
          )}

          {loading ? (
            <div className="h-24 animate-pulse border border-warm-white/10 bg-forest-light/20" />
          ) : projects.length === 0 ? (
            <p className="text-[14px] text-sage">
              No projects yet — add one above.
            </p>
          ) : (
            <div className="space-y-3">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex flex-wrap items-center justify-between gap-3 border border-warm-white/10 bg-forest-light/15 px-5 py-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-lg">{p.name}</h3>
                      {p.isDemo && (
                        <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[11px] text-gold">
                          Demo
                        </span>
                      )}
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-[13px] text-sage">
                      <MapPin size={12} /> {p.address || `${p.lat}, ${p.lng}`}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingProject(p)}
                      className="flex items-center gap-1.5 rounded-full border border-warm-white/25 px-3 py-1.5 text-[13px] transition-colors hover:border-gold"
                    >
                      <Pencil size={13} /> Edit
                    </button>
                    {confirmTarget?.kind === "project" && confirmTarget.id === p.id ? (
                      <div className="flex items-center gap-2">
                        <span className="text-[13px] text-sage">Delete this?</span>
                        <button
                          onClick={confirmDelete}
                          className="rounded-full bg-red-400/20 px-3 py-1.5 text-[13px] text-red-200 hover:bg-red-400/30"
                        >
                          Yes, delete
                        </button>
                        <button
                          onClick={() => setConfirmTarget(null)}
                          className="text-[13px] text-sage hover:text-warm-white"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmTarget({ kind: "project", id: p.id })}
                        className="flex items-center gap-1.5 rounded-full border border-warm-white/25 px-3 py-1.5 text-[13px] text-red-200 transition-colors hover:border-red-300"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Properties */}
        <section>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-serif text-xl">
              <MapPin size={18} className="text-gold" /> Plots
            </h2>
            {editingProperty === undefined && projects.length > 0 && (
              <button
                onClick={() => setEditingProperty(null)}
                className="flex items-center gap-1.5 rounded-full border border-gold/50 px-4 py-2 text-[13px] text-gold transition-colors hover:bg-gold hover:text-forest-deep"
              >
                <Plus size={14} /> Add plot
              </button>
            )}
          </div>

          {projects.length === 0 && (
            <p className="mb-4 text-[14px] text-sage">
              Add a project first — every plot belongs to one.
            </p>
          )}

          {editingProperty !== undefined && (
            <div className="mb-6">
              <PropertyForm
                initial={editingProperty}
                projects={projects}
                onCancel={() => setEditingProperty(undefined)}
                onSaved={() => {
                  setEditingProperty(undefined);
                  loadAll();
                }}
              />
            </div>
          )}

          {loading ? (
            <div className="h-24 animate-pulse border border-warm-white/10 bg-forest-light/20" />
          ) : properties.length === 0 ? (
            <p className="text-[14px] text-sage">No plots yet — add one above.</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {properties.map((p) => (
                <div
                  key={p.id}
                  className="flex gap-4 border border-warm-white/10 bg-forest-light/15 p-4"
                >
                  <div className="h-20 w-20 flex-shrink-0 overflow-hidden bg-forest-deep/50">
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={p.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-serif text-base">{p.title}</h3>
                      {p.isDemo && (
                        <span className="rounded-full border border-gold/40 px-2 py-0.5 text-[11px] text-gold">
                          Demo
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[12px] text-sage">
                      {projectName(p.projectId)}
                    </p>
                    <p className="mt-1 text-[12px] text-sage">
                      {p.sizeLabel} · {p.status}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <button
                        onClick={() => setEditingProperty(p)}
                        className="flex items-center gap-1 rounded-full border border-warm-white/25 px-2.5 py-1 text-[12px] transition-colors hover:border-gold"
                      >
                        <Pencil size={12} /> Edit
                      </button>
                      {confirmTarget?.kind === "property" && confirmTarget.id === p.id ? (
                        <>
                          <button
                            onClick={confirmDelete}
                            className="rounded-full bg-red-400/20 px-2.5 py-1 text-[12px] text-red-200 hover:bg-red-400/30"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setConfirmTarget(null)}
                            className="text-[12px] text-sage hover:text-warm-white"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() =>
                            setConfirmTarget({ kind: "property", id: p.id })
                          }
                          className="flex items-center gap-1 rounded-full border border-warm-white/25 px-2.5 py-1 text-[12px] text-red-200 transition-colors hover:border-red-300"
                        >
                          <Trash2 size={12} /> Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
