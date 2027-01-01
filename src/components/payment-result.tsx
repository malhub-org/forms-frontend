"use client";

import { useEffect, useState } from "react";
import { Check, Clock, LoaderCircle, X } from "lucide-react";
import Link from "next/link";
import { linkStyle, Message, SupportEmail } from "@/components/scholarship/message";
import {
  ApplicationPayment,
  forgetPayment,
  PayablePath,
  rememberedPaymentId,
  verifyPayment,
} from "@/lib/payments";

type Outcome = "checking" | "paid" | "pending" | "failed";

const outcomeOf = (payment: ApplicationPayment | null): Outcome => {
  if (!payment) return "pending";
  if (payment.status === "SUCCEEDED") return "paid";
  if (payment.status === "FAILED" || payment.status === "EXPIRED") return "failed";
  return "pending";
};

export default function PaymentResult({
  path,
  applicationId,
  programme,
  formPath,
}: {
  path: PayablePath;
  applicationId: string;
  programme: string;
  formPath: string;
}) {
  const [outcome, setOutcome] = useState<Outcome>("checking");

  useEffect(() => {
    const paymentId = rememberedPaymentId(applicationId);
    if (!paymentId) {
      setOutcome("pending");
      return;
    }
    verifyPayment(path, applicationId, paymentId)
      .then((payment) => {
        if (payment.status !== "PENDING") forgetPayment(applicationId);
        setOutcome(outcomeOf(payment));
      })
      .catch(() => setOutcome("pending"));
  }, [path, applicationId]);

  if (outcome === "checking") {
    return <Message title="Checking your payment" icon={LoaderCircle} />;
  }

  if (outcome === "paid") {
    return (
      <Message title="Payment successful" icon={Check} tone="success">
        <p>
          Thank you for your payment! Your place on the {programme} is
          confirmed, and we have emailed your receipt and next steps.
        </p>
        <p>
          If you need help, email <SupportEmail />.
        </p>
      </Message>
    );
  }

  if (outcome === "failed") {
    return (
      <Message title="Payment did not go through" icon={X}>
        <p>
          Your payment was not completed. You can{" "}
          <Link href={formPath} className={linkStyle}>
            apply again
          </Link>{" "}
          to try another payment. If money left your account, do not pay again.
          Email <SupportEmail /> and we will check it.
        </p>
      </Message>
    );
  }

  return (
    <Message title="We are checking your payment" icon={Clock} tone="notice">
      <p>
        <strong className="text-foreground">Please do not pay again.</strong>{" "}
        We will email you as soon as your payment is confirmed.
      </p>
      <p>
        If you need help, email <SupportEmail />.
      </p>
    </Message>
  );
}
