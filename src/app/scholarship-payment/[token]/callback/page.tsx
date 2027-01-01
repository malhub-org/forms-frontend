import type { Metadata } from "next";
import OfferLayout from "@/components/scholarship/offer-layout";
import OfferPage from "@/components/scholarship/offer-page";

export const metadata: Metadata = {
  title: "Scholarship Offer | MALhub",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function Page({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return (
    <OfferLayout>
      <OfferPage token={token} returning />
    </OfferLayout>
  );
}
