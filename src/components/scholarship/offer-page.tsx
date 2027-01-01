"use client";

import { useEffect, useState } from "react";
import { CircleAlert, LoaderCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  forgetPayment,
  openCheckout,
  rememberedPaymentId,
} from "@/lib/payments";
import { popup } from "@/lib/popup";
import {
  acceptOffer,
  getOffer,
  RequestError,
  ScholarshipOffer,
  startOfferPayment,
  verifyOfferPayment,
} from "@/lib/scholarship";
import { Message, SupportEmail } from "./message";
import OfferDetails from "./offer-details";
import OfferStatus from "./offer-status";

const RECHECK_EVERY_MS = 5_000;
const RECHECK_LIMIT = 60;

export default function OfferPage({
  token,
  returning = false,
}: {
  token: string;
  returning?: boolean;
}) {
  const { toast } = useToast();
  const [offer, setOffer] = useState<ScholarshipOffer | null>(null);
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      let latest = await getOffer(token, controller.signal);
      const paymentId = returning
        ? rememberedPaymentId(latest.applicationId)
        : null;
      if (paymentId) {
        latest = await verifyOfferPayment(token, paymentId).catch(
          () => ({ ...latest, state: "PENDING" as const })
        );
        if (latest.state !== "OPEN") forgetPayment(latest.applicationId);
        if (latest.state === "CONFIRMED") {
          void popup.fire({
            icon: "success",
            iconColor: "#1f7a45",
            title: "Payment successful",
            text: "Thank you for your payment! Your scholarship place is confirmed, and we have emailed your receipt.",
            confirmButtonText: "OK",
            allowOutsideClick: false,
          });
        } else if (latest.state === "OPEN") {
          void popup.fire({
            icon: "warning",
            iconColor: "#ffc83d",
            title: "Payment did not go through",
            text: "You can try again before the deadline. If money left your account, do not pay again. Email hello@malhub.org and we will check it.",
          });
        }
      }
      if (!controller.signal.aborted) setOffer(latest);
    };

    load().catch((error) => {
      if (controller.signal.aborted) return;
      setProblem(
        error instanceof RequestError && error.status === 404
          ? "This offer link is not valid. Please open the link in your email again."
          : "We could not load your offer. Please check your connection and refresh the page."
      );
    });

    return () => controller.abort();
  }, [token, returning]);

  const isPending = offer?.state === "PENDING";

  useEffect(() => {
    if (!isPending) return;
    let checks = 0;

    const timer = setInterval(async () => {
      checks += 1;
      if (checks >= RECHECK_LIMIT) clearInterval(timer);
      const latest = await getOffer(token).catch(() => null);
      if (latest?.state === "CONFIRMED") setOffer(latest);
    }, RECHECK_EVERY_MS);

    return () => clearInterval(timer);
  }, [isPending, token]);

  const pay = async () => {
    setBusy(true);
    try {
      await acceptOffer(token);
      const started = await startOfferPayment(token);
      if (!started.payment) {
        setOffer(started);
        throw new Error(
          "The payment page could not be opened. Please try again."
        );
      }
      openCheckout(started.applicationId, started.payment);
    } catch (error) {
      toast({
        variant: "destructive",
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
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
  if (offer.state !== "OPEN") return <OfferStatus offer={offer} />;
  return <OfferDetails offer={offer} busy={busy} onPay={pay} />;
}
