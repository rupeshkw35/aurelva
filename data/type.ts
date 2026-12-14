export interface NavLink {
  name: string;
  href: string;
  active?: boolean;
}

export interface HeaderVariant {
  logo: string;
  logoAlt: string;
  links: NavLink[];
  button: string;
  buttonHref: string;
}

export interface HeroVariant {
  backgroundImage: string;
  backgroundAlt: string;
  headingLine1: string;
  headingLine2: string;
  subtitle: string;
  ctaText: string;
  ctaHref: string;
  scrollLabel: string;
  scrollTarget: string;
  quickContactHref: string;
  quickContactLabel: string;
}

export interface AboutVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
}

export interface RoomItem {
  slug: string;
  title: string;
  guests: string;
  size: string;
  image: string;
  imageAlt: string;
  href: string;
  featured?: boolean;
  pricePerNight: string;
  bedType: string;
  view: string;
  description: string;
  highlights: string[];
}

export interface RoomsVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingPart1: string;
  headingPart2: string;
  tagline: string;
  items: RoomItem[];
}

export interface AmenityItem {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface AmenitiesVariant {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  sideTitle: string;
  sideDescription: string;
  featured: AmenityItem;
  items: AmenityItem[];
}

export type WhyChooseUsIconName =
  | "hospitality"
  | "location"
  | "design"
  | "experiences";

export interface WhyChooseUsItem {
  icon: WhyChooseUsIconName;
  title: string;
  description: string;
}

export interface WhyChooseUsVariant {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  sideDescription: string;
  image: string;
  imageAlt: string;
  items: WhyChooseUsItem[];
}

export interface ReviewItem {
  id: string;
  rating: number;
  quote: string;
  author: string;
  initials: string;
  role: string;
  featured?: boolean;
}

export interface ReviewsVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  sideText: string;
  featuredImage: string;
  featuredImageAlt: string;
  prevLabel: string;
  nextLabel: string;
  items: ReviewItem[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface FAQVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  ctaText: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  items: FAQItem[];
}

export type ContactChannelIcon = "bell" | "mail";

export interface ContactChannel {
  icon: ContactChannelIcon;
  title: string;
  linkText: string;
  href: string;
}

export interface ContactFormConfig {
  title: string;
  firstNameLabel: string;
  firstNamePlaceholder: string;
  lastNameLabel: string;
  lastNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  topicLabel: string;
  topicPlaceholder: string;
  topicOptions: string[];
  messageLabel: string;
  messagePlaceholder: string;
  submitText: string;
  successMessage: string;
}

export interface ContactVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  image: string;
  imageAlt: string;
  channels: ContactChannel[];
  form: ContactFormConfig;
}

export type SocialIconName = "instagram" | "facebook" | "youtube";

export interface FooterSocialItem {
  name: string;
  icon: SocialIconName;
  href: string;
}

export interface FooterLink {
  name: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface FooterCTA {
  heading: string;
  buttonText: string;
  buttonHref: string;
  linkText: string;
  linkHref: string;
}

export interface FooterBottomBar {
  copyright: string;
  links: FooterLink[];
}

export interface FooterVariant {
  logo: string;
  logoAlt: string;
  tagline: string;
  email: string;
  phone: string;
  social: FooterSocialItem[];
  columns: FooterColumn[];
  cta: FooterCTA;
  bottomBar: FooterBottomBar;
}

export interface BlogPostItem {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href: string;
  paragraphs: string[];
}

export interface LegalSectionItem {
  heading: string;
  body: string;
}

export interface LegalDocument {
  updatedAt: string;
  intro: string;
  sections: LegalSectionItem[];
}

export interface LegalVariant {
  privacyPolicy: LegalDocument;
  termsAndConditions: LegalDocument;
}

export interface LegalSection {
  variants: {
    NexOilGasLegal1: LegalVariant;
  };
}

export interface BlogVariant {
  eyebrow: string;
  headingPart1: string;
  headingPart2: string;
  sideDescription: string;
  viewAllText: string;
  viewAllHref: string;
  readMoreText: string;
  items: BlogPostItem[];
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export interface PageBannerVariant {
  backgroundImage: string;
  backgroundAlt: string;
  eyebrow: string;
  headingPart1: string;
  headingPart2: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

export interface HeaderSection {
  variants: {
    NexOilGasHeader1: HeaderVariant;
  };
}

export interface HeroSection {
  variants: {
    NexOilGasHero1: HeroVariant;
  };
}

export interface AboutSection {
  variants: {
    NexOilGasAbout1: AboutVariant;
  };
}

export interface RoomsSection {
  variants: {
    NexOilGasRooms1: RoomsVariant;
  };
}

export interface AmenitiesSection {
  variants: {
    NexOilGasAmenities1: AmenitiesVariant;
  };
}

export interface WhyChooseUsSection {
  variants: {
    NexOilGasWhyChooseUs1: WhyChooseUsVariant;
  };
}

export interface ReviewsSection {
  variants: {
    NexOilGasReviews1: ReviewsVariant;
  };
}

export interface FAQSection {
  variants: {
    NexOilGasFAQ1: FAQVariant;
  };
}

export interface ContactSection {
  variants: {
    NexOilGasContact1: ContactVariant;
  };
}

export interface BlogSection {
  variants: {
    NexOilGasBlog1: BlogVariant;
  };
}

export interface PageBannerSection {
  variants: {
    AboutBanner: PageBannerVariant;
    ServicesBanner: PageBannerVariant;
    ContactBanner: PageBannerVariant;
    RoomsBanner: PageBannerVariant;
    ExperiencesBanner: PageBannerVariant;
    DiningBanner: PageBannerVariant;
    BlogBanner: PageBannerVariant;
    TestimonialsBanner: PageBannerVariant;
    FAQBanner: PageBannerVariant;
    PrivacyBanner: PageBannerVariant;
    TermsBanner: PageBannerVariant;
  };
}

export interface ServiceDetailInfo {
  subtitle: string;
  overview: string;
  duration: string;
  availability: string;
  highlightsTitle: string;
  highlights: string[];
  inclusionsTitle: string;
  inclusions: string[];
  ctaText: string;
  ctaHref: string;
  backText: string;
}

export interface ServiceItem {
  slug: string;
  category: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  details: ServiceDetailInfo;
}

export interface ServicesVariant {
  eyebrow: string;
  headingPart1: string;
  headingPart2: string;
  description: string;
  learnMoreText: string;
  items: ServiceItem[];
}

export interface ServicesSection {
  variants: {
    NexOilGasServices1: ServicesVariant;
  };
}

export interface FooterSection {
  variants: {
    NexOilGasFooter1: FooterVariant;
  };
}

export interface Sections {
  Header: HeaderSection;
  Hero: HeroSection;
  About: AboutSection;
  Rooms: RoomsSection;
  Amenities: AmenitiesSection;
  WhyChooseUs: WhyChooseUsSection;
  Reviews: ReviewsSection;
  FAQ: FAQSection;
  Blog: BlogSection;
  PageBanner: PageBannerSection;
  Services: ServicesSection;
  Legal: LegalSection;
  Contact: ContactSection;
  Footer: FooterSection;
}

export interface NexOilGasData {
  sections: Sections;
}

export interface ContentData {
  NexOilGas: NexOilGasData;
}
