"use client";

import mapboxgl from "mapbox-gl";
import polyline from "@mapbox/polyline";
import "mapbox-gl/dist/mapbox-gl.css";
import { useEffect, useRef } from "react";

interface Location {
  lat: number;
  lng: number;
  name: string;
}

interface Coordinates {
  pickup?: Location | null;
  drop?: Location | null;
}

const Map = ({ pickup, drop }: Coordinates) => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  const pickupMarker = useRef<mapboxgl.Marker | null>(null);
  const dropMarker = useRef<mapboxgl.Marker | null>(null);

  const addMarkers = () => {
    if (!map.current) return;

    pickupMarker.current?.remove();
    dropMarker.current?.remove();

    if (pickup) {
      pickupMarker.current = new mapboxgl.Marker({ color: "green" })
        .setLngLat([pickup.lng, pickup.lat])
        .addTo(map.current);
    }

    if (drop) {
      dropMarker.current = new mapboxgl.Marker({ color: "red" })
        .setLngLat([drop.lng, drop.lat])
        .addTo(map.current);
    }
  };

  const fitBounds = () => {
    if (!map.current || !pickup || !drop) return;

    map.current.fitBounds(
      [
        [pickup.lng, pickup.lat],
        [drop.lng, drop.lat],
      ],
      { padding: 50 }
    );
  };

  const drawRoute = async () => {
    if (!pickup || !drop || !map.current) return;

    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${pickup.lng},${pickup.lat};${drop.lng},${drop.lat}?geometries=polyline&overview=full&access_token=${mapboxgl.accessToken}`;

    try {
      const res = await fetch(url);
      if (!res.ok) return;

      const data = await res.json();
      if (!data.routes || !data.routes[0]) return;

      const encoded = data.routes[0].geometry;
      const decoded = polyline.decode(encoded); // returns [lat, lng]

      const coordinates = decoded.map(([lat, lng]) => [lng, lat]); // convert to [lng, lat]

      // Remove old route if exists
      if (map.current.getLayer("route")) map.current.removeLayer("route");
      if (map.current.getSource("route")) map.current.removeSource("route");

      map.current.addSource("route", {
        type: "geojson",
        data: {
          type: "Feature",
          properties: {},
          geometry: { type: "LineString", coordinates },
        },
      });

      map.current.addLayer({
        id: "route",
        type: "line",
        source: "route",
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": "black", "line-width": 5 },
      });
    } catch (err) {
      console.error("Error drawing route:", err);
    }
  };

  useEffect(() => {
    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN!;

    if (!map.current) {
      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: "mapbox://styles/mapbox/streets-v12",
        center: [90.4125, 23.8103],
        zoom: 5,
      });

      map.current.on("load", () => {
        if (pickup && drop) {
          addMarkers();
          fitBounds();
          drawRoute();
        }
      });
    } else {
      if (pickup && drop) {
        addMarkers();
        fitBounds();
        drawRoute();
      }
    }
  }, [pickup, drop]);

  return <div ref={mapContainer} className="w-full h-full" />;
};

export default Map;
