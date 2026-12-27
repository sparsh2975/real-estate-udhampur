"use client";

import { useCallback, useRef, useState } from "react";
import {
  Autocomplete,
  GoogleMap,
  Marker,
  useJsApiLoader,
} from "@react-google-maps/api";
import { Search } from "lucide-react";
import {
  DARK_MAP_STYLE,
  GOOGLE_MAPS_LIBRARIES,
  GOOGLE_MAPS_SCRIPT_ID,
  getGoogleMapsApiKey,
} from "@/lib/googleMaps";

type Props = {
  lat: number;
  lng: number;
  address: string;
  onChange: (next: { lat: number; lng: number; address?: string }) => void;
};

export default function LocationPicker({ lat, lng, address, onChange }: Props) {
  const apiKey = getGoogleMapsApiKey();
  const { isLoaded, loadError } = useJsApiLoader({
    id: GOOGLE_MAPS_SCRIPT_ID,
    googleMapsApiKey: apiKey,
    libraries: GOOGLE_MAPS_LIBRARIES,
  });

  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);

  const handlePlaceChanged = () => {
    const place = autocompleteRef.current?.getPlace();
    const loc = place?.geometry?.location;
    if (!loc) return;
    onChange({
      lat: loc.lat(),
      lng: loc.lng(),
      address: place?.formatted_address || address,
    });
  };

  const handleMarkerDrag = useCallback(
    (e: google.maps.MapMouseEvent) => {
      if (!e.latLng) return;
      onChange({ lat: e.latLng.lat(), lng: e.latLng.lng(), address });
    },
    [address, onChange]
  );

  if (!apiKey) {
    return (
      <div className="space-y-3 border border-warm-white/15 bg-forest-deep/40 p-4">
        <p className="text-[13px] text-sage">
          No Google Maps API key is set, so address search and the drag-to-pin
          map aren&apos;t available here. Enter coordinates directly (you can
          get them by right-clicking a spot on{" "}
          <a
            href="https://www.google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold underline"
          >
            Google Maps
          </a>{" "}
          and copying the numbers shown).
        </p>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-[13px] text-sage">
            Latitude
            <input
              type="number"
              step="any"
              value={lat}
              onChange={(e) =>
                onChange({ lat: Number(e.target.value), lng, address })
              }
              className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white focus:border-gold"
            />
          </label>
          <label className="block text-[13px] text-sage">
            Longitude
            <input
              type="number"
              step="any"
              value={lng}
              onChange={(e) =>
                onChange({ lat, lng: Number(e.target.value), address })
              }
              className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white focus:border-gold"
            />
          </label>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <p className="text-[13px] text-red-300">
        Couldn&apos;t load Google Maps — check that the API key is valid and
        that the Maps JavaScript API + Places API are enabled for it.
      </p>
    );
  }

  if (!isLoaded) {
    return (
      <div className="h-[220px] w-full animate-pulse border border-warm-white/15 bg-forest-deep/40" />
    );
  }

  return (
    <div className="space-y-3">
      <div>
        <label className="mb-1 block text-[13px] text-sage">
          Search for the address
        </label>
        <Autocomplete
          onLoad={(ac) => (autocompleteRef.current = ac)}
          onPlaceChanged={handlePlaceChanged}
        >
          <div className="relative">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sage"
            />
            <input
              type="text"
              defaultValue={address}
              placeholder="Start typing an address…"
              className="w-full border border-warm-white/25 bg-transparent py-2.5 pl-9 pr-3 text-[15px] text-warm-white placeholder:text-sage/50 focus:border-gold"
            />
          </div>
        </Autocomplete>
      </div>

      <p className="text-[12px] text-sage">
        Drag the pin to fine-tune the exact spot.
      </p>
      <div className="h-[220px] w-full overflow-hidden border border-gold/25">
        <GoogleMap
          center={{ lat, lng }}
          zoom={15}
          mapContainerClassName="h-full w-full"
          options={{
            styles: DARK_MAP_STYLE,
            disableDefaultUI: true,
            zoomControl: true,
            gestureHandling: "greedy",
          }}
        >
          <Marker
            position={{ lat, lng }}
            draggable
            onDragEnd={handleMarkerDrag}
          />
        </GoogleMap>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block text-[13px] text-sage">
          Latitude
          <input
            type="number"
            step="any"
            value={lat}
            onChange={(e) =>
              onChange({ lat: Number(e.target.value), lng, address })
            }
            className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white focus:border-gold"
          />
        </label>
        <label className="block text-[13px] text-sage">
          Longitude
          <input
            type="number"
            step="any"
            value={lng}
            onChange={(e) =>
              onChange({ lat, lng: Number(e.target.value), address })
            }
            className="mt-1 w-full border border-warm-white/25 bg-transparent px-3 py-2 text-warm-white focus:border-gold"
          />
        </label>
      </div>
    </div>
  );
}
