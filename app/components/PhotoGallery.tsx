interface GalleryProps{
  photos:string[]
}

export default function PhotoGallery({photos}:GalleryProps){

return(

<div>

<h3>Photos</h3>

<div className="gallery">

{photos.map((img,index)=>(
<img key={index} src={img} />
))}

</div>

</div>

)

}