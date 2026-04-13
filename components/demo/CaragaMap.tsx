"use client";

import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  Tooltip,
} from "react-leaflet";
import type { LatLngTuple } from "leaflet";

export interface MapMarker {
  name: string;
  coords: LatLngTuple;
  detail: string;
  color?: string;
}

interface CaragaMapProps {
  markers: MapMarker[];
  center?: LatLngTuple;
  zoom?: number;
  heightClassName?: string;
}

export default function CaragaMap({
  markers,
  center = [8.95, 125.55],
  zoom = 8,
  heightClassName = "h-[320px]",
}: CaragaMapProps) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-surface-border ${heightClassName}`}>
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker) => (
          <CircleMarker
            key={`${marker.name}-${marker.coords.join("-")}`}
            center={marker.coords}
            radius={10}
            pathOptions={{
              color: marker.color ?? "#00E5A0",
              fillColor: marker.color ?? "#00E5A0",
              fillOpacity: 0.75,
              weight: 2,
            }}
          >
            <Tooltip direction="top" offset={[0, -10]} opacity={1}>
              {marker.name}
            </Tooltip>
            <Popup>
              <div className="space-y-1">
                <p className="text-sm font-semibold">{marker.name}</p>
                <p className="text-xs">{marker.detail}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
