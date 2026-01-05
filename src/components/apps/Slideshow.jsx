import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const images = [
  "https://via.placeholder.com/600x360?text=Image+1",
  "https://via.placeholder.com/600x360?text=Image+2",
  "https://via.placeholder.com/600x360?text=Image+3",
]

export default function Slideshow() {
  const [index, setIndex] = useState(0)

  const next = () => setIndex((i) => (i + 1) % images.length)
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length)

  return (
    <Card className="w-[640px] mx-auto">
      <CardContent className="p-4">
        <div className="flex flex-col items-center gap-4">
          <img
            src={images[index]}
            alt={`Slide ${index + 1}`}
            className="rounded-md shadow-sm w-full"
          />
          <div className="flex gap-3">
            <Button variant="outline" onClick={prev}>Previous</Button>
            <Button onClick={next}>Next</Button>
          </div>
          <p className="text-sm text-muted-foreground">Slide {index + 1} of {images.length}</p>
        </div>
      </CardContent>
    </Card>
  )
}
