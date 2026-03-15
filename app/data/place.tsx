export interface Place {
  name: string
  rating: number
  reviews: number
  address: string
  timings: Record<string,string>
  photos: string[]
}

const place: Place = {
  name: "Exelon Circuits Private Limited",
  rating: 5.0,
  reviews: 28,
  address: "Second Floor, MELRIC, Old Post Office Rd, Iddya, Surathkal, Mangaluru, Karnataka 575014",

  timings: {
    Monday: "9:00 AM – 5:00 PM",
    Tuesday: "9:00 AM – 5:00 PM",
    Wednesday: "9:00 AM – 5:00 PM",
    Thursday: "9:00 AM – 5:00 PM",
    Friday: "9:00 AM – 5:00 PM",
    Saturday: "9:00 AM – 5:00 PM",
    Sunday: "Closed"
  },

  photos: [
    "image1.png",
    "image2.png",
    "image3.png"
  ]
}

export default place