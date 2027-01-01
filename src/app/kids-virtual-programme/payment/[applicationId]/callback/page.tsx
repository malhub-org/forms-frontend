import type { Metadata } from "next";
import PaymentResult from "@/components/payment-result";
import OfferLayout from "@/components/scholarship/offer-layout";

export const metadata: Metadata = {
  title: "Kids Virtual Programme Payment | MALhub",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default async function Page({
  params,
}: {
  params: Promise<{ applicationId: string }>;
}) {
  const { applicationId } = await params;
  return (
    <OfferLayout>
      <PaymentResult
        path="kids-applications"
        applicationId={applicationId}
        programme="kids virtual programme"
        formPath="/kids-virtual-programme"
      />
    </OfferLayout>
  );
}
