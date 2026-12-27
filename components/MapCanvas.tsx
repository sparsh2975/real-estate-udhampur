"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Circle,
  GoogleMap,
  InfoWindow,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";
import { useReducedMotion } from "framer-motion";
import { LocateFixed } from "lucide-react";
import type { Project, Property } from "@/lib/db";
import {
  DARK_MAP_STYLE,
  GOOGLE_MAPS_LIBRARIES,
  GOOGLE_MAPS_SCRIPT_ID,
  getGoogleMapsApiKey,
} from "@/lib/googleMaps";

const DEFAULT_CENTER = { lat: 32.916, lng: 75.1419 }; // Udhampur, as a fallback
const directionsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

const REFERENCE_POINTS = [
  {
    id: "jammu",
    name: "Jammu City",
    lat: 32.7353,
    lng: 74.8617,
    blurb: "About 55 km / an hour's drive via NH44.",
  },
  {
    id: "katra",
    name: "Katra (Vaishno Devi)",
    lat: 32.9894,
    lng: 74.9333,
    blurb: "About 40 km away — around an hour by road.",
  },
];

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

type OpenInfo =
  | { kind: "project"; id: string }
  | { kind: "reference"; id: string }
  | { kind: "property"; id: string }
  | { kind: "you" }
  | null;

export default function MapCanvas() {
  const apiKey = getGoogleMapsApiKey();
  const { isLoaded, loadError } = useJsApiLoader({
    id: GOOGLE_MAPS_SCRIPT_ID,
    googleMapsApiKey: apiKey,
    libraries: GOOGLE_MAPS_LIBRARIES,
  });

  const [projects, setProjects] = useState<Project[]>([]);
  const [properties, setProperties] = useState<Property[]>([]);
  const [open, setOpen] = useState<OpenInfo>(null);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(
    null
  );
  const [locating, setLocating] = useState(false);
  const [locateError, setLocateError] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    Promise.all([
      fetch("/api/projects").then((r) => r.json()),
      fetch("/api/properties").then((r) => r.json()),
    ])
      .then(([p, pl]) => {
        setProjects(p.projects ?? []);
        setProperties(pl.properties ?? []);
      })
      .catch(() => {
        // Non-fatal — the map still shows reference points.
      });
  }, []);

  const center = useMemo(() => {
    const first = projects[0];
    return first ? { lat: first.lat, lng: first.lng } : DEFAULT_CENTER;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projects[0]?.id]);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleLocate = () => {
    if (!("geolocation" in navigator)) {
      setLocateError("Location isn't supported in this browser.");
      return;
    }
    setLocating(true);
    setLocateError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setOpen({ kind: "you" });
        setLocating(false);
      },
      () => {
        setLocateError(
          "Couldn't get your location — check permissions and try again."
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const nearestProject = useMemo(() => {
    if (!userPos || projects.length === 0) return null;
    return projects.reduce((closest, p) => {
      const d = haversineKm(userPos.lat, userPos.lng, p.lat, p.lng);
      return !closest || d < closest.distance ? { project: p, distance: d } : closest;
    }, null as { project: Project; distance: number } | null);
  }, [userPos, projects]);

  if (!apiKey) {
    return (
      <div className="flex min-h-[300px] w-full flex-col items-center justify-center gap-5 border border-gold/25 bg-forest-light/20 px-6 py-10 text-center md:min-h-[360px]">
        <p className="max-w-md text-[15px] text-sage">
          The interactive map needs a Google Maps API key. You can still open
          directions to each project directly in Google Maps:
        </p>
        {projects.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-3">
            {projects.map((project) => (
              <a
                key={project.id}
                href={directionsUrl(project.lat, project.lng)}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gold/40 px-4 py-2 text-[13px] text-gold transition-colors hover:border-gold hover:text-gold-light"
              >
                Directions to {project.name}
              </a>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3">
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Udhampur%2C%20Jammu%20and%20Kashmir"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gold/40 px-4 py-2 text-[13px] text-gold transition-colors hover:border-gold hover:text-gold-light"
            >
              Directions to Udhampur
            </a>
            <p className="text-[13px] text-sage">
              Add a project in the admin panel to show its exact directions.
            </p>
          </div>
        )}
        <p className="text-[12px] text-sage/80">
          Add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY on the server for the interactive
          map and address search.
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="flex h-[480px] w-full items-center justify-center border border-gold/25 bg-forest-light/20 px-6 text-center md:h-[560px]">
        <p className="max-w-md text-[15px] text-sage">
          Couldn&apos;t load Google Maps — check that the API key is valid and
          that the Maps JavaScript API is enabled for it.
        </p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="h-[480px] w-full animate-pulse border border-gold/15 bg-forest-light/40 md:h-[560px]" />
    );
  }

  return (
    <div className="relative h-[480px] w-full overflow-hidden border border-gold/25 md:h-[560px]">
      <GoogleMap
        center={center}
        zoom={projects.length > 0 ? 11 : 10}
        mapContainerClassName="h-full w-full"
        options={{
          styles: DARK_MAP_STYLE,
          disableDefaultUI: true,
          zoomControl: true,
          gestureHandling: "cooperative",
          backgroundColor: "#0D1F17",
        }}
      >
        {projects.map((project) => (
          <div key={project.id}>
            <Circle
              center={{ lat: project.lat, lng: project.lng }}
              radius={3000}
              options={{
                strokeColor: "#B8935A",
                strokeWeight: 1,
                fillColor: "#B8935A",
                fillOpacity: 0.07,
              }}
            />
            <Marker
              position={{ lat: project.lat, lng: project.lng }}
              animation={window.google.maps.Animation.DROP}
              icon={{
                path: window.google.maps.SymbolPath.CIRCLE,
                scale: 10,
                fillColor: "#B8935A",
                fillOpacity: 1,
                strokeColor: "#F8F5EC",
                strokeWeight: 2,
              }}
              onClick={() => setOpen({ kind: "project", id: project.id })}
            >
              {open?.kind === "project" && open.id === project.id && (
                <InfoWindow onCloseClick={() => setOpen(null)}>
                  <div className="premium-info">
                    <p className="info-eyebrow">
                      {project.isDemo ? "Demo project" : "Project area"}
                    </p>
                    <h4>{project.name}</h4>
                    {project.description && <p>{project.description}</p>}
                    <div className="info-actions">
                      <a
                        href={directionsUrl(project.lat, project.lng)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Get directions
                      </a>
                      <button onClick={() => scrollTo("#properties")}>
                        View properties
                      </button>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </Marker>
          </div>
        ))}

        {properties
          .filter((p) => typeof p.lat === "number" && typeof p.lng === "number")
          .map((p) => (
            <Marker
              key={p.id}
              position={{ lat: p.lat as number, lng: p.lng as number }}
              animation={window.google.maps.Animation.DROP}
              icon={{
                path: window.google.maps.SymbolPath.CIRCLE,
                scale: 7,
                fillColor: "#B8935A",
                fillOpacity: 1,
                strokeColor: "#F8F5EC",
                strokeWeight: 2,
              }}
              onClick={() => setOpen({ kind: "property", id: p.id })}
            >
              {open?.kind === "property" && open.id === p.id && (
                <InfoWindow onCloseClick={() => setOpen(null)}>
                  <div className="premium-info">
                    <p className="info-eyebrow">
                      {p.sizeLabel}
                      {p.isDemo ? " · Demo" : ""}
                    </p>
                    <h4>{p.title}</h4>
                    <p>
                      {p.address || p.location} — {p.status}
                    </p>
                    {p.price && <p>{p.price}</p>}
                    {typeof p.lat === "number" &&
                      typeof p.lng === "number" && (
                        <div className="info-actions">
                          <a
                            href={directionsUrl(p.lat, p.lng)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Get directions
                          </a>
                        </div>
                      )}
                  </div>
                </InfoWindow>
              )}
            </Marker>
          ))}

        {REFERENCE_POINTS.map((r) => (
          <Marker
            key={r.id}
            position={{ lat: r.lat, lng: r.lng }}
            icon={{
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 6,
              fillColor: "#C9CFC6",
              fillOpacity: 1,
              strokeColor: "#0D1F17",
              strokeWeight: 1,
            }}
            onClick={() => setOpen({ kind: "reference", id: r.id })}
          >
            {open?.kind === "reference" && open.id === r.id && (
              <InfoWindow onCloseClick={() => setOpen(null)}>
                <div className="premium-info">
                  <p className="info-eyebrow">Reference point</p>
                  <h4>{r.name}</h4>
                  <p>{r.blurb}</p>
                </div>
              </InfoWindow>
            )}
          </Marker>
        ))}

        {userPos && (
          <Marker
            position={userPos}
            animation={window.google.maps.Animation.DROP}
            icon={{
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: 7,
              fillColor: "#6FA37A",
              fillOpacity: 1,
              strokeColor: "#F8F5EC",
              strokeWeight: 2,
            }}
            onClick={() => setOpen({ kind: "you" })}
          >
            {open?.kind === "you" && (
              <InfoWindow onCloseClick={() => setOpen(null)}>
                <div className="premium-info">
                  <p className="info-eyebrow">You are here</p>
                  {nearestProject && (
                    <p>
                      ~{nearestProject.distance.toFixed(0)} km from{" "}
                      {nearestProject.project.name} (straight line)
                    </p>
                  )}
                </div>
              </InfoWindow>
            )}
          </Marker>
        )}
      </GoogleMap>

      <div className="absolute bottom-4 left-4 z-10 flex flex-col items-start gap-2">
        <button
          onClick={handleLocate}
          disabled={locating}
          className="flex items-center gap-2 rounded-full border border-gold/50 bg-forest-deep/90 px-4 py-2.5 text-[13px] text-warm-white transition-colors duration-300 hover:border-gold disabled:opacity-70"
        >
          <LocateFixed size={14} />
          {locating ? "Locating…" : "How far am I?"}
        </button>
        {locateError && (
          <span className="max-w-[220px] rounded bg-forest-deep/95 px-3 py-1.5 text-[12px] leading-snug text-sage">
            {locateError}
          </span>
        )}
      </div>
    </div>
  );
}
