import { about, why, labels } from "@/data/resort";
import { Heading, Picture, TextLink } from "./PageBanner";

export default function About({ full = false }: { full?: boolean }) {
  return (
    <>
      <section id="about" className="wrap space split intro">
        <div className="paired">
          <Picture photo={{ image: about.primaryImage, imageAlt: about.primaryImageAlt }} />
          <Picture
            photo={{ image: about.secondaryImage, imageAlt: about.secondaryImageAlt }}
            sizes="(max-width: 760px) 46vw, 22vw"
          />
        </div>
        <div>
          <Heading tag={about.eyebrow} first={about.headingLine1} last={about.headingLine2} />
          <p>{about.description}</p>
          {full ? (
            <TextLink href="/gallery">{labels.gallery}</TextLink>
          ) : (
            <TextLink href={about.ctaHref}>{about.ctaText}</TextLink>
          )}
        </div>
      </section>
      {full && (
        <section className="sand">
          <div className="wrap space split">
            <div>
              <Heading tag={why.eyebrow} first={why.headingLine1} last={why.headingLine2} />
              <p>{why.sideDescription}</p>
              <div className="reasons">
                {why.items.map((item) => (
                  <div key={item.icon}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <Picture photo={why} />
          </div>
        </section>
      )}
    </>
  );
}
