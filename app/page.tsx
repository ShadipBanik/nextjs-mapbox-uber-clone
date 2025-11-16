import Image from "next/image";
import Map from "./components/map";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col  h-screen">
      <div className=" flex-1">
        <Map />
      </div>
      <div className="flex-1">
        {/* Header */}
        <div className="flex justify-between mt-5 p-2">
          <img
            src="/uber-Logo.png"
            alt="logo"
            width="100" // required
            height="20" // required
          />
          <div className="flex items-center gap-2 ">
            <h3 className="text-lg font-medium">Shadip Banik</h3>
            <img
              src="/user.jpg"
              alt="/user-logo"
              className="rounded-full h-12 w-12 border border-gray-300 p-px"
            />
          </div>
        </div>
        <div className="flex gap-4 md:gap-6 px-4">
          <Link
            href="/features/search"
            className="bg-gray-200 text-md font-bold flex flex-1 flex-col h-32 items-center rounded-lg transform hover:scale-105 transition"
          >
            <img
              src="/cards/top_bar_rides_3d.png"
              alt="ride"
              className="h-3/5"
            />
            Ride
          </Link>

          <Link
            href="/features/search"
            className="bg-gray-200 text-md font-bold flex flex-1 flex-col h-32 items-center rounded-lg transform hover:scale-105 transition"
          >
            <img src="/cards/intercity.png" alt="ride" className="h-3/5" />
            Wheels
          </Link>

          <Link
            href="/features/search"
            className="bg-gray-200 text-md font-bold flex flex-1 flex-col h-32 items-center rounded-lg transform hover:scale-105 transition"
          >
            <img src="/cards/reserve_clock.png" alt="ride" className="h-3/5" />
            Reserve
          </Link>
        </div>
        <div className="px-4 mt-8">
          <div className="h-20 bg-gray-200 text-xl font-bold p-4 flex items-center">
            Where to?
          </div>
        </div>
      </div>
    </div>
  );
}
