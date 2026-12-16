import { banners, nav, offers } from "@/data/resort";
import PageBanner, { Heading, Picture, TextLink } from "@/components/PageBanner";

export const metadata = { title: nav.offers };

export default function OffersPage() {
  return (
    <>
      <PageBanner data={banners.offers} />
      {offers.items.map((offer) => (
        <section className="alternating" key={offer.title}>
          <div className="wrap space split">
            <Picture photo={offer} />
            <div>
              <Heading tag={offer.eyebrow} first={offer.title} />
              <p>{offer.text}</p>
              <TextLink href={offer.href}>{offer.cta}</TextLink>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
