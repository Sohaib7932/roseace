"use client";

import Image from "next/image";
import { useState } from "react";
import { Icon } from "./icons";

type Photo = { src: string; name: string };

export function Gallery({
  photos,
  partner,
  initialPhoto,
}: {
  photos: Photo[];
  partner: string;
  initialPhoto: number;
}) {
  const [selected, setSelected] = useState(initialPhoto);
  const photo = photos[selected];

  return (
    <div className="gallery" role="group" aria-label={partner + " gallery"}>
      <a
        className="gallery-preview"
        href={photo.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={"Open full image of " + photo.name + " in a new tab"}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={partner + " — " + photo.name}
          fill
          unoptimized
        />
        <span className="round">
          <Icon name="expand" size={18} />
        </span>
      </a>
      {photos.length > 1 && (
        <div className="gallery-thumbs">
          {photos.map((item, i) => (
            <button
              key={item.src}
              type="button"
              aria-pressed={selected === i}
              onClick={() => setSelected(i)}
            >
              <Image src={item.src} alt={item.name} width={110} height={70} unoptimized />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
