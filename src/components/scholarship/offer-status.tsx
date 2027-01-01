import { CalendarX2, Check, Clock, X } from "lucide-react";
import {
  formatDeadline,
  formatPrice,
  ScholarshipOffer,
} from "@/lib/scholarship";
import { Message, SupportEmail } from "./message";

export default function OfferStatus({ offer }: { offer: ScholarshipOffer }) {
  const { firstName, courseTitle, reference, priceMinor, deadline, state } = offer;

  if (state === "CONFIRMED") {
    return (
      <Message title="Your place is confirmed" icon={Check} tone="success">
        <p>
          Thank you, {firstName}. We have your {formatPrice(priceMinor)} commitment
          fee, and your scholarship place for {courseTitle} is confirmed.
        </p>
        <p>
          We have emailed your receipt. Next, we will email you your start
          information, orientation details and how to join your class.
        </p>
        <p>
          Your application reference is {reference}. If you need help, email{" "}
          <SupportEmail />.
        </p>
      </Message>
    );
  }

  if (state === "PENDING") {
    return (
      <Message title="We are checking your payment" icon={Clock} tone="notice">
        <p>
          <strong className="text-foreground">Please do not pay again.</strong>{" "}
          Your place is not confirmed yet. We will email you as soon as we know.
        </p>
        <p>
          If you need help, email <SupportEmail /> with your application
          reference, {reference}.
        </p>
      </Message>
    );
  }

  if (state === "EXPIRED") {
    return (
      <Message title="This offer has expired" icon={CalendarX2}>
        <p>
          {deadline
            ? `The deadline to pay was ${formatDeadline(deadline)}.`
            : "The deadline to pay has passed."}{" "}
          Please do not make a payment now.
        </p>
        <p>
          If you have already paid, or something stopped you from paying, email{" "}
          <SupportEmail /> with your application reference, {reference}.
        </p>
      </Message>
    );
  }

  return (
    <Message title="This offer is closed" icon={X}>
      <p>
        You cannot pay with this link. If you think this is a mistake, email{" "}
        <SupportEmail /> with your application reference, {reference}.
      </p>
    </Message>
  );
}
