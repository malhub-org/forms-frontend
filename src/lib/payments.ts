import { request } from "@/lib/api";

export type PaymentStatus =
  | "PENDING"
  | "SUCCEEDED"
  | "FAILED"
  | "EXPIRED"
  | "NEEDS_REVIEW"
  | "REFUND_PENDING"
  | "REFUNDED"
  | "WAIVED";

export interface ApplicationPayment {
  id: string;
  reference: string;
  status: PaymentStatus;
  amountMinor: number;
  currency: string;
  authorizationUrl: string | null;
  paidAt: string | null;
}

export interface SubmittedApplication {
  id: string;
  reference: string | null;
  amountDueMinor: number | null;
  currency: string;
}

export type PayablePath = "virtual-applications" | "kids-applications";

const storageKey = (applicationId: string) => `malhub.payment.${applicationId}`;

export const startPayment = (path: PayablePath, applicationId: string) =>
  request<ApplicationPayment>(`apply/${path}/${applicationId}/payments`, {
    method: "POST",
    headers: { "Idempotency-Key": crypto.randomUUID() },
  });

export const verifyPayment = (
  path: PayablePath,
  applicationId: string,
  paymentId: string
) =>
  request<ApplicationPayment>(
    `apply/${path}/${applicationId}/payments/${paymentId}/verify`,
    { method: "POST" }
  );

export function openCheckout(applicationId: string, payment: ApplicationPayment) {
  if (!payment.authorizationUrl) {
    throw new Error("The payment page could not be opened. Please try again.");
  }
  sessionStorage.setItem(storageKey(applicationId), payment.id);
  window.location.assign(payment.authorizationUrl);
}

export const rememberedPaymentId = (applicationId: string) =>
  sessionStorage.getItem(storageKey(applicationId));

export const forgetPayment = (applicationId: string) =>
  sessionStorage.removeItem(storageKey(applicationId));
