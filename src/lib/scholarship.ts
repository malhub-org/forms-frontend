import * as z from "zod";
import { request } from "@/lib/api";
import { ApplicationPayment } from "@/lib/payments";
import { formSchemaScholarship } from "@/validators";

export { RequestError } from "@/lib/api";
export { formatPrice } from "@/lib/programmes";

export type ScholarshipAnswers = z.infer<typeof formSchemaScholarship>;

export type OfferState = "OPEN" | "PENDING" | "CONFIRMED" | "EXPIRED" | "CLOSED";

export interface ScholarshipOffer {
  applicationId: string;
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  courseTitle: string;
  requestedCourseTitle: string;
  priceMinor: number;
  currency: string;
  deadline: string | null;
  state: OfferState;
  payment: ApplicationPayment | null;
}

const offerPath = (token: string) =>
  `apply/scholarship-offers/${encodeURIComponent(token)}`;

export const submitApplication = (answers: ScholarshipAnswers) =>
  request<{ id: string; reference: string }>("apply/scholarship-applications", {
    method: "POST",
    body: JSON.stringify(answers),
  });

export const getOffer = (token: string, signal?: AbortSignal) =>
  request<ScholarshipOffer>(offerPath(token), { signal });

export const acceptOffer = (token: string) =>
  request<ScholarshipOffer>(`${offerPath(token)}/accept`, {
    method: "POST",
  });

export const startOfferPayment = (token: string) =>
  request<ScholarshipOffer>(`${offerPath(token)}/payments`, {
    method: "POST",
    headers: { "Idempotency-Key": crypto.randomUUID() },
  });

export const verifyOfferPayment = (token: string, paymentId: string) =>
  request<ScholarshipOffer>(
    `${offerPath(token)}/payments/${paymentId}/verify`,
    { method: "POST" }
  );

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(new Date(date));

export const formatDeadline = (deadline: string) =>
  `11:59pm on ${formatDate(deadline)} (Nigeria time)`;
