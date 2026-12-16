import { Suspense } from "react";
import { banners, booking } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import BookingBar from "@/components/BookingBar";
import BookingResults from "@/components/booking/BookingResults";

export const metadata = { title: booking.title, description: booking.choose };

export default function BookingPage() {
  return (
    <>
      <PageBanner data={banners.booking} />
      <Suspense fallback={<BookingBar inline />}>
        <BookingResults />
      </Suspense>
    </>
  );
}
