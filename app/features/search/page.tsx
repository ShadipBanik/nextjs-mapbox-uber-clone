"use client";
import { ArrowLeft, MoveLeft, Star, StarIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import SearchInput from "../../components/shared/searchInput";
import { useLocation } from "../../context/LocationContext";
import Link from "next/link";

const Search = () => {
  const router = useRouter();
  const { pickup,drop,setPickup, setDrop } = useLocation()


    const handleSave = () => {
    if (!pickup && !drop) {
      alert('Please select a location first!')
      return
    }

    // Navigate with query parameters
    router.push('/features/confirm')
  }

  return (
    <div>
      <div className="h-screen bg-gray-200">
        <div className="p-2 bg-white">
          <button
            className="flex items-center   text-gray-800 hover:text-blue-600 transition"
          >
            <Link href="/">
             <img src="https://img.icons8.com/ios-filled/50/long-arrow-left.png" className="h-10 w-12 object-contain cursor-pointer" /> 
            </Link>
          </button>
        </div>
        <div className="flex bg-white items-center p-4">
          <div className="flex flex-col items-center">
            <img
              src="/searchicon/icons8-filled-circle-50.png"
              className="h-2.5"
            />
            <img
              src="/searchicon/icons8-vertical-line-50.png"
              className="h-10 "
            />
            <img src="/searchicon/icons8-square-26.png" className="h-3" />
          </div>
          <div className="flex flex-col flex-1 gap-3">
            <SearchInput label="from" name="from" placeholder="Enter pickup location"   onSelect={setPickup} />
            <SearchInput label="to" name="to" placeholder="Where to"  onSelect={setDrop}  />
            {/* <input className="h-10 bg-gray-200 rounded p-2 outline-none border-none" type="text" name="from" placeholder="Enter pickup location" />
            <input className="h-10 bg-gray-200 rounded p-2 outline-none border-none" type="text" name="from" placeholder="Where to" /> */}

          </div>
          <div className="flex items-center"> 
            <img src="https://img.icons8.com/?size=100&id=11153&format=png&color=1A1A1A" className="w-10 h-10 bg-gray-200 rounded-full ml-3" />
          </div>
        </div>
        <div className="flex items-center bg-white px-4 py-2 mt-2">
          <img src="https://img.icons8.com/ios-filled/50/FFFFFF/star--v1.png" className="w-10 h-10 text-white mr-2 bg-gray-400 p-2 rounded-full"  />
          Saved Places
        </div>
        <div className="p-4">
           <button  onClick={handleSave} className="w-full p-3 text-center text-xl cursor-pointer rounded-xs bg-black text-white">Confirm Locations </button>
        </div>
      </div>
    </div>
  );
};

export default Search;
