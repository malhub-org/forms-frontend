"use client";

import { useEffect, useState } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { useScholarshipPayment } from "@/hooks/use-scholarship-payment";
import { useToast } from "@/hooks/use-toast";
import { popup } from "@/lib/popup";
import {
  acceptOffer,
  getOffer,
  RequestError,
  ScholarshipOffer,
  verifyPayment,
} from "@/lib/scholarship";
import { Message, SupportEmail } from "./message";
import OfferDetails from "./offer-details";
import OfferStatus from "./offer-status";

const RECHECK_EVERY_MS = 5_000;
const RECHECK_LIMIT = 60;

export default function OfferPage({ token }: { token: string }) {
  const { toast } = useToast();
  const { isReady, openPayment } = useScholarshipPayment();
  const [offer, setOffer] = useState<ScholarshipOffer | null>(null);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    getOffer(token, controller.signal)
      .then(setOffer)
      .catch((error) => {
        if (controller.signal.aborted) return;
        setProblem(
          error instanceof RequestError && error.status === 404
            ? "This offer link is not valid. Please open the link in your email again."
            : "We could not load your offer. Please check your connection and refresh the page."
        );
      });

    return () => controller.abort();
  }, [token]);

  const isPending = offer?.state === "pending";

  // Shows the result as soon as Paystack confirms, without a page refresh.
  useEffect(() => {
    if (!isPending) return;
    let checks = 0;

    const timer = setInterval(async () => {
      checks += 1;
      if (checks >= RECHECK_LIMIT) clearInterval(timer);
      const latest = await getOffer(token).catch(() => null);
      if (latest?.state === "confirmed") setOffer(latest);
    }, RECHECK_EVERY_MS);

    return () => clearInterval(timer);
  }, [isPending, token]);

  const checkPayment = async (reference: string) => {
    setBusy(true);
    try {
      const checked = await verifyPayment(token, reference);
      setOffer(checked);
      if (checked.state === "confirmed") {
        popup.fire({
          icon: "success",
          iconColor: "#1f7a45",
          title: "Payment successful",
          text: "Thank you for your payment! Your scholarship place is confirmed, and we have emailed your receipt.",
          confirmButtonText: "OK",
          allowOutsideClick: false,
        });
      } else if (checked.state === "open") {
        popup.fire({
          icon: "warning",
          iconColor: "#ffc83d",
          title: "Payment did not go through",
          text: "You can try again before the deadline. If money left your account, do not pay again. Email hello@malhub.org and we will check it.",
        });
      }
    } catch {
      // The payment may still have worked, so never invite a second one here.
      setOffer((current) => current && { ...current, state: "pending" });
    } finally {
      setBusy(false);
    }
  };

  const pay = async () => {
    if (!isReady()) {
      toast({
        variant: "destructive",
        description:
          "The payment window is not ready yet. Please try again in a moment.",
      });
      return;
    }

    setBusy(true);
    try {
      const accepted = await acceptOffer(token);
      setOffer(accepted);
      openPayment(accepted, {
        onPaid: checkPayment,
        onClose: () =>
          popup.fire({
            icon: "warning",
            iconColor: "#ffc83d",
            title: "Payment incomplete",
            text: "You closed the payment window before finishing. You can try again before the deadline. If money left your account, do not pay again. Email hello@malhub.org and we will check it.",
          }),
      });
    } catch (error) {
      toast({
        variant: "destructive",
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setBusy(false);
    }
  };

  if (problem) {
    return (
      <Message title="We could not open this page" icon={CircleAlert}>
        <p>
          {problem} If you need help, email <SupportEmail />.
        </p>
      </Message>
    );
  }
  if (!offer) return <Message title="Loading your offer" icon={LoaderCircle} />;
  if (offer.state !== "open") return <OfferStatus offer={offer} />;
  return <OfferDetails offer={offer} busy={busy} onPay={pay} />;
}
