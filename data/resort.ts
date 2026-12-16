import content from "./content.json";

const sections = content.NexOilGas.sections;
export const site = content.resort;
export const { nav, labels, booking, offers, experiences } = site;
export const header = sections.Header.variants.NexOilGasHeader1;
export const footer = sections.Footer.variants.NexOilGasFooter1;
export const hero = sections.Hero.variants.NexOilGasHero1;
export const about = sections.About.variants.NexOilGasAbout1;
export const why = sections.WhyChooseUs.variants.NexOilGasWhyChooseUs1;
export const rooms = sections.Rooms.variants.NexOilGasRooms1;
export const amenities = sections.Amenities.variants.NexOilGasAmenities1;
export const services = sections.Services.variants.NexOilGasServices1;
export const journal = sections.Blog.variants.NexOilGasBlog1;
export const reviews = sections.Reviews.variants.NexOilGasReviews1;
export const faq = sections.FAQ.variants.NexOilGasFAQ1;
export const contact = sections.Contact.variants.NexOilGasContact1;
export const legal = sections.Legal.variants.NexOilGasLegal1;
export const banners = { ...sections.PageBanner.variants, ...site.banners };

const routes: Record<string, string> = site.routes;
export const route = (href: string) => routes[href] ?? href;
export const roomList = rooms.items.map((room) => ({ ...room, href: route(room.href) }));
export const posts = journal.items.map((post) => ({ ...post, href: route(post.href) }));
export const facilities = [amenities.featured, ...amenities.items].map((item) => ({
  ...item,
  href: route(item.href),
}));
export const serviceList = [...services.items, site.wedding].map((item) => ({
  ...item,
  href: route(`/services/${item.slug}`),
}));
export const servicePages = serviceList.filter((item) => item.href.startsWith("/services/"));
export const activities = experiences.map((item) => ({ ...item, href: `/experiences/${item.slug}` }));
export type Room = (typeof roomList)[number];
export type Service = (typeof serviceList)[number];
export type Photo = { image: string; imageAlt: string };
export type Banner = {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingPart1: string;
  headingPart2?: string;
  description?: string;
};
export function getService(slug: string) {
  const service = serviceList.find((item) => item.slug === slug);
  if (!service) throw new Error(slug);
  return service;
}

export const slides = [
  { ...amenities.featured, first: hero.headingLine1, last: hero.headingLine2, sub: hero.subtitle },
  { ...roomList[3], first: rooms.headingPart1, last: rooms.headingPart2, sub: rooms.tagline },
  {
    ...getService("mediterranean-dining"),
    first: banners.DiningBanner.headingPart1,
    last: banners.DiningBanner.headingPart2,
    sub: amenities.items[1].description,
  },
  {
    ...activities[0],
    first: banners.ExperiencesBanner.headingPart1,
    last: banners.ExperiencesBanner.headingPart2,
    sub: why.items[3].description,
  },
];

export const gallery = [
  [
    { image: hero.backgroundImage, imageAlt: hero.backgroundAlt },
    { image: about.primaryImage, imageAlt: about.primaryImageAlt },
    amenities.featured,
    contact,
    why,
    site.wedding,
  ],
  roomList,
  [getService("mediterranean-dining"), activities[1]],
  [
    activities[0],
    amenities.items[3],
    activities[2],
    amenities.items[0],
    amenities.items[2],
    { image: about.secondaryImage, imageAlt: about.secondaryImageAlt },
  ],
].flatMap((items, index) => items.map(({ image, imageAlt }) => ({ image, imageAlt, group: index + 1 })));
