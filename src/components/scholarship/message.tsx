import { useEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import FormHeading from "@/components/form-heading";

export const linkStyle =
  "font-medium text-link underline underline-offset-4";

export function SupportEmail() {
  return (
    <a href="mailto:hello@malhub.org" className={linkStyle}>
      hello@malhub.org
    </a>
  );
}

const TONES = {
  success: "bg-success text-white",
  notice: "bg-action text-foreground",
  neutral: "bg-soft text-primary",
};

// A message in place of the offer. It takes focus, so screen readers announce the change.
export function Message({
  title,
  icon: Icon,
  tone = "neutral",
  children,
}: {
  title: string;
  icon: LucideIcon;
  tone?: keyof typeof TONES;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="rounded-[28px] border bg-card p-5 outline-none sm:p-8"
    >
      <span
        className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full ${TONES[tone]}`}
      >
        <Icon className="h-7 w-7" aria-hidden="true" />
      </span>
      <FormHeading>{title}</FormHeading>
      {children && (
        <div className="mt-4 space-y-4 text-base text-muted-foreground">
          {children}
        </div>
      )}
    </div>
  );
}
