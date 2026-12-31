import { useEffect } from "react";
import { ScholarshipOffer } from "@/lib/scholarship";

interface Handlers {
  onPaid: (reference: string) => void;
  onClose: () => void;
}

const customField = (name: string, value: string) => ({
  display_name: name,
  variable_name: name,
  value,
});

// Loads Paystack's payment window. Card details are only entered there.
export function useScholarshipPayment() {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const isReady = () => Boolean(window.PaystackPop);

  const openPayment = (
    offer: ScholarshipOffer,
    { onPaid, onClose }: Handlers
  ) => {
    const reference = `scholarship-${offer.applicationId}-${Date.now()}`;
    let paid = false;

    // Written inline so TypeScript rejects option names Paystack does not know.
    window.PaystackPop.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
      ref: reference,
      email: offer.email,
      amount: offer.price * 100,
      currency: "NGN",
      metadata: {
        custom_fields: [
          customField("applicationId", offer.applicationId),
          customField("applicationType", "scholarship"),
          customField("applicationReference", offer.reference),
        ],
      },
      callback: function () {
        paid = true;
        onPaid(reference);
      },
      onClose: function () {
        if (!paid) onClose();
      },
    }).openIframe();
  };

  return { isReady, openPayment };
}
