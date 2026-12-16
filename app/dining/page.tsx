import { banners, getService, labels, site } from "@/data/resort";
import PageBanner, { Heading, TextLink } from "@/components/PageBanner";
import { ServiceDetails } from "@/components/Details";
import Reviews from "@/components/Reviews";

const dining = getService("mediterranean-dining");
export const metadata = {
  title: banners.DiningBanner.eyebrow,
  description: banners.DiningBanner.description,
};

export default function DiningPage() {
  return (
    <>
      <PageBanner data={banners.DiningBanner} />
      <section className="wrap space">
        <Heading tag={labels.menu} first={labels.menuIntro}>
          <TextLink href={dining.href}>{labels.details}</TextLink>
        </Heading>
        <div className="cards menu">
          {site.dining.map((meal) => (
            <div key={meal.title}>
              <h3>{meal.title}</h3>
              <div className="eyebrow">{meal.time}</div>
              {meal.dishes.map((dish) => (
                <p key={dish}>{dish}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
      <ServiceDetails item={dining} />
      <Reviews />
    </>
  );
}
