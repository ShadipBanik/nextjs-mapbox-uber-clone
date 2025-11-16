import { CarList } from "@/app/data/carList";
import { NextResponse } from "next/server";
import React, { useEffect, useState } from "react";
interface Location {
  lat: number;
  lng: number;
  name: string;
}

interface coordinates {
  pickup?: Location | null;
  drop?: Location | null;
}

const BASE_FARE = 4;
const PER_KM = 0.50;
const PER_MIN = 0.30;

const RideSelector = ({ pickup, drop }: coordinates) => {
  const carList = CarList;
  const [distanceKm, setDistanceKm] = useState(0);
  const [durationMin, setDurationMin] = useState(0);
  const coordsStr = `${pickup?.lng},${pickup?.lat};${drop?.lng},${drop?.lat}`;
  useEffect(() => {
    // Mapbox Directions API (driving)
    getResult(coordsStr);
  }, [pickup, drop]);

  const getResult = async (coordsStr: any) => {
    if(!pickup && !drop) return
    const url = `https://api.mapbox.com/directions/v5/mapbox/driving/${coordsStr}?access_token=${process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN}`;
    const resp = await fetch(url);
    const data = await resp.json();

    const route = data.routes[0];

    const distanceKm = route.distance / 1000;
    const durationMin = Math.ceil(route.duration / 60);

    setDistanceKm(distanceKm);
    setDurationMin(durationMin);
    console.log(route);
    console.log("Distance (KM):", distanceKm);
    console.log("Duration (Minutes):", durationMin);
  };

    const calculateFare = (multiplier: number) => {
    const cost = BASE_FARE + distanceKm * PER_KM + durationMin * PER_MIN;
    return Math.round(cost * multiplier).toFixed(2);
  };

  return (
    <div className="flex-1 overflow-y-scroll flex flex-col ">
      <div className="text-gray-500 text-center text-xs py-2 border-b border-gray-200 ">
        {" "}
        Choose a ride, or swipe up for more
      </div>
      <div className=" overflow-y-scroll">
        {carList.map((car) => (
          <div key={car.id} className="flex items-center p-4">
            <img src="/cards/top_bar_rides_3d.png" className="h-14 mr-4" />
            <div className="flex-1">
              <div className=" text-sm font-semibold">{car.name}</div>
              <div className="text-blue-500 text-xs">{durationMin} min trip • {distanceKm.toFixed(1)} km</div>
            </div>
            <div className="text-sm">
              ${calculateFare(car.mutltiplier)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RideSelector;
