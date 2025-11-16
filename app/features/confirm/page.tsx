"use client"
import React, { useEffect } from 'react'
import Map from '../../components/map'
import { useLocation } from '../../context/LocationContext'
import RideSelector from '../../components/rideselector/rideSelector'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const Confirm = () => {
  const {pickup,drop} = useLocation()
  const router = useRouter();
  useEffect(()=>{
    if(!pickup && !drop) return  router.push('/') 
  })
  return (
      <div>
        <div className='flex h-screen flex-col'>
            <div className='rounded-full absolute top-4 left-4 p-2 z-10 bg-white shadow-lg cursor-pointer'>
              <Link href="/features/search" className=''>
                <img src="https://img.icons8.com/?size=100&id=39776&format=png&color=000000" className="h-10 w-10 object-contain" /> 
              </Link>
            </div>
            <Map  pickup={pickup} drop={drop}/>
            <div className='flex-1 flex flex-col h-1/2 '>
                <RideSelector pickup={pickup} drop={drop} />  
              <div className='border-t-2 border-gray-200'>
                <div className='bg-black text-white m-4 py-4 text-center text-xl'>
                    Confirm UberX
                </div>
              </div>
            </div>
        </div>
      </div>
  )
}

export default Confirm