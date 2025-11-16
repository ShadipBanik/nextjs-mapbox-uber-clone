'use client'
import { createContext, useContext, useState, ReactNode } from 'react'

interface Location {
  lat: number
  lng: number
  name: string
}

interface LocationContextType {
  pickup: Location | null
  drop: Location | null
  setPickup: (loc: Location) => void
  setDrop: (loc: Location) => void
}

const LocationContext = createContext<LocationContextType | undefined>(undefined)

export const LocationProvider = ({ children }: { children: ReactNode }) => {
  const [pickup, setPickup] = useState<Location | null>(null)
  const [drop, setDrop] = useState<Location | null>(null)

  return (
    <LocationContext.Provider value={{ pickup, drop, setPickup, setDrop }}>
      {children}
    </LocationContext.Provider>
  )
}

export const useLocation = () => {
  const context = useContext(LocationContext)
  if (!context) throw new Error('useLocation must be used inside LocationProvider')
  return context
}
