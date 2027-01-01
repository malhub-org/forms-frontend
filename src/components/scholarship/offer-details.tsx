import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  GraduationCap,
  Hash,
  LockKeyhole,
  Mail,
  User,
} from "lucide-react";
import Link from "next/link";
import FormHeading from "@/components/form-heading";
import { Button } from "@/components/ui/button";
import {
  formatDeadline,
  formatPrice,
  ScholarshipOffer,
} from "@/lib/scholarship";
import { useProgramme } from "@/hooks/use-programme";
import { linkStyle, SupportEmail } from "./message";

export default function OfferDetails({
  offer,
  busy,
  onPay,
}: {
  offer: ScholarshipOffer;
  busy: boolean;
  onPay: () => void;
}) {
  const price = formatPrice(offer.priceMinor);
  const { programme } = useProgramme("SCHOLARSHIP");
  const details = [
    { icon: User, label: "Name", value: `${offer.firstName} ${offer.lastName}` },
    { icon: Mail, label: "Email", value: offer.email },
    { icon: GraduationCap, label: "Course", value: offer.courseTitle },
    { icon: Hash, label: "Reference", value: offer.reference },
    { icon: BadgeCheck, label: "Tuition", value: "100% funded" },
  ];

  return (
    <>
      <div className="overflow-hidden rounded-[28px] border bg-card">
        <div className="bg-action p-5 sm:p-8">
          <FormHeading>Congratulations, {offer.firstName}.</FormHeading>
          <p className="mt-3 text-base text-foreground">
            You have been selected for the {programme?.name ?? "scholarship"}.
            Pay the commitment fee to accept your offer and confirm your place.
          </p>
        </div>

        <div className="p-5 sm:p-8">
          {offer.courseTitle !== offer.requestedCourseTitle && (
            <p className="mb-6 rounded-[18px] bg-soft p-4 text-sm">
              You applied for {offer.requestedCourseTitle}, but this offer is for{" "}
              <strong>{offer.courseTitle}</strong>. If you have questions about this,
              email <SupportEmail /> before you pay.
            </p>
          )}

          <dl className="space-y-3 text-[15px] sm:text-base">
            {details.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex justify-between gap-4">
                <dt className="flex shrink-0 items-center gap-2.5 self-start text-muted-foreground">
                  <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="min-w-0 text-right font-medium [overflow-wrap:anywhere]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border-t pt-6">
            <div className="flex items-baseline justify-between gap-6">
              <p className="font-semibold">Commitment fee</p>
              <p className="font-title text-[28px] font-semibold leading-tight tracking-[-0.02em]">
                {price}
              </p>
            </div>
            <p className="mt-1 flex items-start gap-2 text-sm text-muted-foreground">
              <CalendarClock
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              {offer.deadline
                ? `Pay by ${formatDeadline(offer.deadline)}`
                : "Pay before the programme starts"}
            </p>
          </div>

          <Button
            type="button"
            className="mt-6 w-full gap-2 bg-foreground px-4 text-white hover:bg-primary"
            disabled={busy}
            onClick={onPay}
          >
            {busy ? (
              "Please wait..."
            ) : (
              <>
                Accept offer and pay {price}
                <ArrowRight className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
              </>
            )}
          </Button>

          <p className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
            <LockKeyhole
              className="mt-0.5 h-4 w-4 shrink-0"
              aria-hidden="true"
            />
            <span>
              Paid securely through Paystack. This is a one-time, non-refundable
              payment. It is separate from tuition and is not a contribution
              towards the cost of the training.
            </span>
          </p>
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Before you pay, read the{" "}
        <Link
          href="https://malhub.org/scholarship/"
          target="_blank"
          rel="noreferrer noopener"
          className={linkStyle}
        >
          scholarship details
        </Link>{" "}
        and our{" "}
        <Link
          href="https://malhub.org/term-and-condition/"
          target="_blank"
          rel="noreferrer noopener"
          className={linkStyle}
        >
          terms and conditions
        </Link>
        . Need help, or do not want the place? Email <SupportEmail />.
      </p>
    </>
  );
}
