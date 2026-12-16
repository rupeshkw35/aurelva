"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { gallery, nav, site } from "@/data/resort";

export default function Gallery() {
  const [filter, setFilter] = useState(0);
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const photos = gallery.filter((item) => !filter || filter === item.group);
  const photo = photos[index];
  const move = (step: number) => setIndex((value) => (value + photos.length + step) % photos.length);
  return (
    <section className="wrap space">
      <div className="filters">
        {site.gallery.categories.map((label, i) => (
          <button
            key={label}
            aria-pressed={filter === i}
            onClick={() => {
              setIndex(0);
              setFilter(i);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="gallery" key={filter}>
        {photos.map((item, i) => (
          <button
            key={item.image}
            className="picture fade"
            aria-label={item.imageAlt}
            onClick={() => {
              setIndex(i);
              viewer.current?.showModal();
            }}
          >
            <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 760px) 90vw, 45vw" />
            <Maximize2 />
          </button>
        ))}
      </div>
      <dialog
        className="viewer"
        ref={viewer}
        aria-label={nav.gallery}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onClick={(event) => {
          if (event.target === viewer.current) viewer.current?.close();
        }}
      >
        <button className="round close" aria-label={nav.close} onClick={() => viewer.current?.close()}>
          <X />
        </button>
        <button className="round" aria-label={site.gallery.prev} onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <div aria-live="polite">
          <div className="picture">
            <Image
              key={photo.image}
              src={photo.image}
              alt={photo.imageAlt}
              fill
              sizes="90vw"
              className="fade"
            />
          </div>
          <p>{photo.imageAlt}</p>
        </div>
        <button className="round" aria-label={site.gallery.next} onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </dialog>
    </section>
  );
}
