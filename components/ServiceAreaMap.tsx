"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

// Approximate polygon boundaries for the three service regions
const OC_POLYGON: [number, number][] = [
  [33.9464, -118.1209],
  [33.9464, -117.9500],
  [33.9200, -117.7000],
  [33.8700, -117.5700],
  [33.7422, -117.4100],
  [33.6200, -117.4200],
  [33.4269, -117.5064],
  [33.4269, -117.7000],
  [33.5200, -117.9200],
  [33.7414, -118.1050],
  [33.8000, -118.1600],
  [33.9464, -118.1209],
];

const LA_AREA_POLYGON: [number, number][] = [
  [33.7414, -118.2500],
  [33.7414, -118.1209],
  [33.8000, -118.1600],
  [33.9464, -118.1209],
  [33.9464, -118.0000],
  [34.1200, -117.9500],
  [34.1200, -118.2500],
  [33.7414, -118.2500],
];

const IE_POLYGON: [number, number][] = [
  [33.8700, -117.5700],
  [33.9200, -117.7000],
  [33.9464, -117.9500],
  [33.9464, -118.0000],
  [34.1200, -117.9500],
  [34.1500, -117.5000],
  [34.1500, -117.3500],
  [33.8753, -117.3500],
  [33.7500, -117.4500],
  [33.7422, -117.4100],
  [33.8700, -117.5700],
];

export default function ServiceAreaMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Dynamically import Leaflet to avoid SSR issues
    import("leaflet").then((L) => {
      if (!mapRef.current || mapInstanceRef.current) return;

      const map = L.map(mapRef.current, {
        center: [33.75, -117.85],
        zoom: 9,
        scrollWheelZoom: false,
        zoomControl: true,
      });

      mapInstanceRef.current = map;

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map);

      const fillColor = "#0B2D52";
      const strokeColor = "#0B2D52";

      const polyStyle = {
        color: strokeColor,
        weight: 2,
        opacity: 0.85,
        fillColor,
        fillOpacity: 0.18,
      };

      L.polygon(OC_POLYGON, polyStyle).bindTooltip("Orange County", { sticky: false, permanent: false }).addTo(map);
      L.polygon(LA_AREA_POLYGON, polyStyle).bindTooltip("LA County", { sticky: false, permanent: false }).addTo(map);
      L.polygon(IE_POLYGON, polyStyle).bindTooltip("Inland Empire", { sticky: false, permanent: false }).addTo(map);
    });

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapRef}
      className="w-full h-56 md:h-72 rounded-xl overflow-hidden"
      aria-label="Service area map"
    />
  );
}
