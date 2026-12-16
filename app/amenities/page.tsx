import { amenities, banners, getService, nav } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { ServiceDetails } from "@/components/Details";
import { AmenitiesGrid } from "@/components/Collections";

export const metadata = { title: nav.amenities, description: amenities.sideDescription };

export default function AmenitiesPage() {
  return (
    <>
      <PageBanner data={{ ...banners.amenities, description: amenities.sideDescription }} />
      <ServiceDetails id="pool" item={getService("infinity-pool-lounging")} />
      <ServiceDetails id="beach" item={getService("private-beach-cabanas")} />
      <AmenitiesGrid />
    </>
  );
}
