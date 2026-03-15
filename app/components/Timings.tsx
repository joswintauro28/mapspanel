"use client"

import { useState } from "react"

interface TimingsProps {
  timings: Record<string,string>
}

export default function Timings({timings}:TimingsProps){

const [open,setOpen] = useState<boolean>(false)

return(

<div>

<h3>Opening Hours</h3>

{open &&

Object.entries(timings).map(([day,time])=>(
<p key={day}>
{day} : {time}
</p>
))

}

<button className="btn" onClick={()=>setOpen(!open) }>
{open ? "Show Less" : "Show more"}
</button>

</div>

)

}