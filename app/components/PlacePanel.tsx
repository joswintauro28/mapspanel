"use client"

import { useState, useEffect } from "react"
import place from "../data/place"
import Timings from "./Timings"
import PhotoGallery from "./PhotoGallery"
import LoadingSkeleton from "./LoadingSkeleton"

export default function PlacePanel() {

  const [loading,setLoading] = useState<boolean>(true)

  useEffect(()=>{
    setTimeout(()=>{
      setLoading(false)
    },1500)
  },[])

  if(loading){
    return <LoadingSkeleton/>
  }

  return(


    
    <div className="panel">

      <h2>{place.name}</h2>

      <p>⭐{place.rating} ({place.reviews} reviews)</p>

      <p>{place.address}</p>

      <Timings timings={place.timings}/>

      <PhotoGallery photos={place.photos}/>

    </div>

  )
}