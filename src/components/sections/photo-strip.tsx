import Image from "next/image";

const photos = [
  { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/nas/n1.jpg", alt: "NASCAR" },
  { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/indy1.jpg", alt: "IndyCar" },
  { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/landspeed1.jpg", alt: "Land Speed" },
  { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/p935/po24.jpg", alt: "Porsche 935" },
  { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/ruth1.jpg", alt: "Off-Road" },
  { src: "https://s3.amazonaws.com/crewchiefsteve.com/pics/vintage/v103.jpg", alt: "Vintage" },
];

export function PhotoStrip() {
  return (
    <div className="relative w-full overflow-hidden">
      {/* Top racing stripe */}
      <div className="h-1 racing-stripe" />

      <div className="grid grid-cols-3 md:grid-cols-6 h-24 md:h-32">
        {photos.map((photo) => (
          <div key={photo.alt} className="relative overflow-hidden">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-cover hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 33vw, 16vw"
            />
            <div className="absolute inset-0 bg-background/40 hover:bg-transparent transition-colors duration-500" />
          </div>
        ))}
      </div>

      {/* Bottom racing stripe */}
      <div className="h-1 racing-stripe" />
    </div>
  );
}
