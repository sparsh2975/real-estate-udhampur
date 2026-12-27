/**
 * Shared constants for every place in the app that loads the Google Maps
 * JavaScript API via @react-google-maps/api's `useJsApiLoader`. The library
 * dedupes script loading across components *as long as every caller uses
 * the same `id` and the same `libraries` array* — so keep both here and
 * import them everywhere instead of redeclaring them.
 */
export const GOOGLE_MAPS_SCRIPT_ID = "real-estate-udhampur-google-maps";
export const GOOGLE_MAPS_LIBRARIES: "places"[] = ["places"];

export function getGoogleMapsApiKey(): string {
  return process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "";
}

/** Dark, forest-toned custom style for the Google Map (Snazzy-Maps style
 * JSON format) so it matches the rest of the site instead of Google's
 * default light theme. */
export const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0d1f17" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0d1f17" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#c9cfc6" }] },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#243b2c" }],
  },
  {
    featureType: "landscape.natural",
    elementType: "geometry",
    stylers: [{ color: "#15301f" }],
  },
  {
    featureType: "poi",
    elementType: "geometry",
    stylers: [{ color: "#1a3324" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#8fae96" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#1d3d27" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#243b2c" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#15301f" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#c9cfc6" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#2e4a37" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#1a3324" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#081310" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6b8a73" }],
  },
];
