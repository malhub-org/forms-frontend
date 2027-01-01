import { request } from "@/lib/api";

export type ProgrammeKey =
  | "SCHOLARSHIP"
  | "VIRTUAL"
  | "ONSITE"
  | "KIDS_VIRTUAL"
  | "KIDS_PHYSICAL";

interface ProgrammeCourse {
  courseId: string;
  title: string;
}

interface ClassTime {
  key: string;
  label: string;
}

export interface Programme {
  key: ProgrammeKey;
  name: string;
  priceMinor: number | null;
  siblingPriceMinor: number | null;
  applicationDeadline: string | null;
  startDate: string | null;
  applicationsOpen: boolean;
  courses: ProgrammeCourse[];
  classTimes: ClassTime[];
}

export const getProgrammes = (signal?: AbortSignal) =>
  request<Programme[]>("apply/programmes", { signal });

export const formatPrice = (priceMinor: number) =>
  `₦${(priceMinor / 100).toLocaleString("en-NG")}`;

export const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Lagos",
  }).format(new Date(date));
