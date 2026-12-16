import { banners, getService, nav } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { ServiceDetails } from "@/components/Details";

export const metadata = { title: nav.wellness };

export default function WellnessPage() {
  return (
    <>
      <PageBanner data={banners.wellness} />
      <ServiceDetails id="spa" item={getService("coastal-spa-rituals")} />
      <ServiceDetails id="fitness" item={getService("personal-fitness-studio")} />
    </>
  );
}
