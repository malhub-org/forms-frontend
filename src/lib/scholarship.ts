import * as z from "zod";
import { formSchemaScholarship } from "@/validators";

export const COMMITMENT_FEE = "₦29,500";

export type ScholarshipAnswers = z.infer<typeof formSchemaScholarship>;

export interface ScholarshipOffer {
  applicationId: string;
  reference: string;
  firstName: string;
  lastName: string;
  email: string;
  course: string;
  requestedCourse: string;
  price: number;
  deadline: string;
  state: "open" | "pending" | "confirmed" | "expired" | "closed";
}

export class RequestError extends Error {
  constructor(message: string, readonly status: number) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}scholarship-applications${path}`,
    { ...init, headers: { "Content-Type": "application/json" } }
  );
  const body = await response.json().catch(() => null);
  if (!response.ok) {
    throw new RequestError(
      body?.message || "Something went wrong. Please try again.",
      response.status
    );
  }
  return body.data;
}

const offerPath = (token: string) => `/payment/${encodeURIComponent(token)}`;

export const submitApplication = (answers: ScholarshipAnswers) =>
  request<{ reference: string }>("", {
    method: "POST",
    body: JSON.stringify(answers),
  });

export const getOffer = (token: string, signal?: AbortSignal) =>
  request<ScholarshipOffer>(offerPath(token), { signal });

export const acceptOffer = (token: string) =>
  request<ScholarshipOffer>(`${offerPath(token)}/accept`, { method: "POST" });

export const verifyPayment = (token: string, reference: string) =>
  request<ScholarshipOffer>(`${offerPath(token)}/verify`, {
    method: "POST",
    body: JSON.stringify({ reference }),
  });

export const formatPrice = (price: number) =>
  `₦${price.toLocaleString("en-NG")}`;

export const formatDeadline = (deadline: string) => {
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(new Date(deadline));
  return `11:59pm on ${date} (Nigeria time)`;
};
