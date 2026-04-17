import Image from "next/image"
import { ZoomIn } from "lucide-react"

type GalleryImage = {
  src: string
  alt: string
}

interface HotelGalleryProps {
  hero: GalleryImage
  thumbnails: [GalleryImage, GalleryImage, GalleryImage, GalleryImage]
  extraCount: number
}

export function HotelGallery({ hero, thumbnails, extraCount }: HotelGalleryProps) {
  return (
    <section
      aria-label="Galerie photo de l'hôtel"
      className="grid grid-cols-1 md:grid-cols-12 gap-4 h-[480px] md:h-[600px] mb-12"
    >
      <figure className="md:col-span-8 overflow-hidden rounded-2xl relative group">
        <Image
          src={hero.src || "/placeholder.svg"}
          alt={hero.alt}
          fill
          sizes="(min-width: 768px) 66vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          priority
        />
        <figcaption className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
          <span className="text-background font-medium inline-flex items-center gap-2">
            <ZoomIn className="size-5" aria-hidden="true" />
            Voir la galerie complète
          </span>
        </figcaption>
      </figure>

      <div className="md:col-span-4 grid grid-cols-2 grid-rows-2 gap-4">
        {thumbnails.map((thumb, i) => {
          const isLast = i === thumbnails.length - 1
          return (
            <figure key={thumb.src} className="overflow-hidden rounded-2xl relative">
              <Image
                src={thumb.src || "/placeholder.svg"}
                alt={thumb.alt}
                fill
                sizes="(min-width: 768px) 17vw, 50vw"
                className="object-cover"
              />
              {isLast ? (
                <button
                  type="button"
                  className="absolute inset-0 bg-foreground/50 flex items-center justify-center text-background font-bold text-lg cursor-pointer hover:bg-foreground/60 transition-colors"
                  aria-label={`Voir les ${extraCount} photos supplémentaires`}
                >
                  {"+"}
                  {extraCount} Photos
                </button>
              ) : null}
            </figure>
          )
        })}
      </div>
    </section>
  )
}
