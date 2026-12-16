"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { amenities, facilities, labels } from "@/data/resort";

export default function Amenities() {
  const [active, setActive] = useState(0);
  const selected = facilities[active];
  return (
    <section className="wrap space split facilities">
      <div className="picture">
        <Image
          key={selected.image}
          src={selected.image}
          alt={selected.imageAlt}
          fill
          sizes="(max-width:760px) 120vw, 1200px"
          className="fade"
        />
      </div>
      <div>
        <div className="eyebrow">{amenities.eyebrow}</div>
        <h2>
          {amenities.headingLine1} <em>{amenities.headingLine2}</em>
        </h2>
        <div className="accordion">
          {facilities.map((item, index) => (
            <div key={item.slug}>
              <h3>
                <button
                  aria-disabled={active === index}
                  aria-expanded={active === index}
                  aria-controls={item.slug}
                  onClick={() => setActive(index)}
                >
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  {item.title}
                  {active === index ? <Minus /> : <Plus />}
                </button>
              </h3>
              <div className="fold" id={item.slug} inert={active !== index}>
                <div>
                  <p>{item.description}</p>
                  <Link className="text-link" href={item.href}>
                    {labels.discover}
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Link className="text-link" href="/amenities">
          {labels.seeAll}
          <ArrowRight size={19} />
        </Link>
      </div>
    </section>
  );
}
