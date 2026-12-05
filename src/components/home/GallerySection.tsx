"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";

// Add six photos to /public/gallery (1.jpg to 6.jpg) from your own events.
const photos = [
  { src: "https://thumbs.dreamstime.com/b/person-holds-stack-warm-winter-clothes-jacket-hat-scarf-sweater-donations-drive-volunteering-help-to-homeless-clothing-367122584.jpg", caption: "Winter clothes drive, Mirpur" },
  { src: "https://directtextilestore.com/blog/_media/34248797/files/blankets-for-homeless-1024x683-jsknt-fofhf-15i8v.jpg", caption: "Blankets for night shelters" },
  { src: "https://isustainrecycling.com/wp-content/uploads/2022/06/KTTRB-0001.jpeg", caption: "Lakeside cleanup crew" },
  { src: "https://thumbs.dreamstime.com/b/volunteer-group-wears-gloves-holds-forest-saplings-to-plant-ground-save-world-trees-reduce-global-warming-481438398.jpg", caption: "Saplings going into the ground" },
  { src: "https://bsmedia.business-standard.com/_media/bs/img/article/2026-07/10/full/1783623661-4952.jpg?im=FitAndFill=(382,233)", caption: "Free health camp" },
  { src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVT3e9Qo5XFMP8OJ3B2FnaANsf1UR3ucoLcjomWgJSUCfKF5e8Tv2PZG8&s=10", caption: "Evening school for street kids" },
];

function Tile({ src, caption }: { src: string; caption: string }) {
  const [broken, setBroken] = useState(false);
  return (
    <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
      {broken ? (
        <div className="grid size-full place-items-center text-muted-foreground"><ImageOff className="size-6" /></div>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={caption} loading="lazy" onError={() => setBroken(true)} className="size-full object-cover transition duration-500 group-hover:scale-105" />
      )}
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white">{caption}</figcaption>
    </figure>
  );
}

export default function GallerySection() {
  return (
    <section className="section-pad">
      <div className="container-page">
        <h2 className="section-title">Moments from the field</h2>
        <p className="section-sub">A look at what volunteers have done together.</p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => <Tile key={p.src} {...p} />)}
        </div>
      </div>
    </section>
  );
}
