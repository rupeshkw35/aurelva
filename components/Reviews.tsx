"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useState } from "react";
import { reviews, labels } from "@/data/resort";

function Quote({ review }: { review: (typeof reviews.items)[number] }) {
  return (
    <figure className="rise">
      <div className="stars" aria-label={`${review.rating} ${labels.stars}`}>
        {Array.from({ length: review.rating }, (_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>
      <blockquote>{review.quote}</blockquote>
      <figcaption>
        {review.author}
        <small>{review.role}</small>
      </figcaption>
    </figure>
  );
}

export default function Reviews({ full = false }: { full?: boolean }) {
  const items = reviews.items;
  const [index, setIndex] = useState(
    Math.max(
      0,
      items.findIndex((item) => item.featured),
    ),
  );

  if (full)
    return (
      <section className="wrap space testimonials">
        <div className="eyebrow">{reviews.sideText}</div>
        <h2>
          {reviews.headingLine1} <em>{reviews.headingLine2}</em>
        </h2>
        {items.map((item) => (
          <Quote key={item.id} review={item} />
        ))}
      </section>
    );

  return (
    <section className="reviews space">
      <Image fill sizes="100vw" src={reviews.featuredImage} alt={reviews.featuredImageAlt} />
      <div className="wrap">
        <div className="eyebrow ornament">{reviews.eyebrow}</div>
        <div aria-live="polite">
          <Quote key={index} review={items[index]} />
        </div>
        <div className="review-controls">
          <button
            className="round"
            aria-label={reviews.prevLabel}
            onClick={() => setIndex((index + items.length - 1) % items.length)}
          >
            <ArrowLeft size={19} />
          </button>
          <Link href="/testimonials">{labels.allReviews}</Link>
          <button
            className="round"
            aria-label={reviews.nextLabel}
            onClick={() => setIndex((index + 1) % items.length)}
          >
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
    </section>
  );
}
