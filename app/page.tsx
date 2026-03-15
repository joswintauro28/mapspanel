"use client"

import PlacePanel from "./components/PlacePanel"

export default function Home() {
  return (
    <div className="container">

      <div className="map">
        Map area of exeloncircuits.
      </div>

      <PlacePanel/>

    </div>
  )
}