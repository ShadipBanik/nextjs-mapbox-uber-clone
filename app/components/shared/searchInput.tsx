"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import Mapbox SearchBox — disable SSR
const SearchBox = dynamic(
  () => import("@mapbox/search-js-react").then((mod) => mod.SearchBox),
  { ssr: false }
);

interface Props {
  name: string;
  label?: string;
  placeholder: string;
  onSelect: (coords: { lat: number; lng: number; name: string }) => void;
}

export default function SearchInput({
  name,
  label,
  placeholder,
  onSelect,
}: Props) {
  const [coords, setCoords] = useState<{
    lat: number;
    lng: number;
    name: string;
  } | null>(null);

  const boxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Delay to allow Mapbox DOM to render
    const timer = setTimeout(() => {
      const input = boxRef.current?.querySelector("input");
      if (input) {
        input.id = name;
        input.name = name;
        input.className =
          " w-full bg-gray-200 rounded h-[35px] p-[10px] shadow-none outline-none border-none";
      }

      // Hide search icon (SVG)
      const svg = boxRef.current?.querySelector("svg");
      if (svg) svg.style.display = "none";

      // Remove default Mapbox styling
      const shadowBox = boxRef.current?.querySelector(
        '[class*="--SearchBox"]'
      ) as HTMLElement;
      if (shadowBox) {
        shadowBox.style.boxShadow = "none";
        shadowBox.style.border = "none";
        shadowBox.style.background = "transparent";
      }

      /* -----------------------------------------------------
       ✔ FIX THE aria-hidden WARNING
       Mapbox sets aria-hidden="true" on results container.
       We remove it whenever suggestions are visible.
      ----------------------------------------------------- */
      const removeAriaHidden = () => {
        const resultsEl = document.querySelector(
          '.mbx0dc97493--Results'
        ) as HTMLElement | null;

        if (resultsEl && resultsEl.getAttribute("aria-hidden") === "true") {
          resultsEl.removeAttribute("aria-hidden");
        }
      };

      // Watch for DOM mutations (Mapbox updates DOM dynamically)
      const observer = new MutationObserver(() => removeAriaHidden());
      const target = boxRef.current;
      if (target) {
        observer.observe(target, {
          subtree: true,
          attributes: true,
        });
      }

      removeAriaHidden(); // initial cleanup

      return () => observer.disconnect();
    }, 300);

    return () => clearTimeout(timer);
  }, [name]);

  const handleRetrieve = (res: any) => {
    if (!res?.features?.length) return;
    const place = res.features[0];
    const [lng, lat] = place.geometry.coordinates;
    const placeName = place.properties.name || place.place_name;

    const data = { lat, lng, name: placeName };
    setCoords(data);
    onSelect(data);
  };

  return (
    <div ref={boxRef} className="w-full max-w-md mx-auto">
      <SearchBox
        accessToken={process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN!}
        placeholder={placeholder}
        onRetrieve={handleRetrieve}
      />
    </div>
  );
}
