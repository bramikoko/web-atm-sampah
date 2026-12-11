"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { getLocations } from "@/lib/store";
import type { AtmLocation } from "@/lib/types";

interface Props {
  selectedId: string | null;
}

export default function LocationMap({ selectedId }: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const locationsRef = useRef<AtmLocation[]>([]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const locations = getLocations().filter((l) => l.active);
    locationsRef.current = locations;

    const map = L.map(containerRef.current).setView([-3.3194, 114.5908], 12);
    mapRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    const icon = L.divIcon({
      className: "atm-pin-wrap",
      html: '<div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:9999px;background:#059669;color:#fff;font-weight:700;font-size:13px;border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)">A</div>',
      iconSize: [30, 30],
      iconAnchor: [15, 15],
      popupAnchor: [0, -14],
    });

    locations.forEach((loc) => {
      const popup = `<div style="font-family:sans-serif;min-width:180px">
        <strong>${loc.name}</strong><br/>
        <span>${loc.area}</span><br/>
        <span>${loc.hours}</span><br/>
        <span>${loc.code}</span><br/>
        <span>${loc.facilities.join(" · ")}</span>
      </div>`;
      const marker = L.marker([loc.lat, loc.lng], { icon }).addTo(map).bindPopup(popup);
      markersRef.current.set(loc.id, marker);
    });

    const markers = markersRef.current;
    return () => {
      map.remove();
      mapRef.current = null;
      markers.clear();
    };
  }, []);

  useEffect(() => {
    if (!selectedId || !mapRef.current) return;
    const loc = locationsRef.current.find((l) => l.id === selectedId);
    if (!loc) return;
    mapRef.current.flyTo([loc.lat, loc.lng], 14);
    const marker = markersRef.current.get(selectedId);
    if (marker) {
      const t = window.setTimeout(() => marker.openPopup(), 700);
      return () => window.clearTimeout(t);
    }
  }, [selectedId]);

  return <div ref={containerRef} className="h-full w-full" aria-label="Peta lokasi ATM Sampah Banjarmasin" />;
}
