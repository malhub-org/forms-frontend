import { z } from "zod";

export const formSchemaVirtual = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  course: z.enum(
    [
      "frontend_coding",
      "backend_web_developer",
      "ui_ux_design",
      "data_analytics",
      "product_management",
      "cybersecurity",
      "technical_writing",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    }
  ),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => ({
      message: "Please select one.",
    }),
  }),
  country: z.string().min(2, {
    message: "Country must be at least 2 characters.",
  }),
  state: z.string().min(2, {
    message: "State must be at least 2 characters.",
  }),
  time: z.enum(
    [
      "morning_10am_12pm",
      "afternoon_1pm_3pm",
      "evening_5pm_7pm",
      "evening_7pm_9pm",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    }
  ),
  source: z.enum(
    [
      "whatsapp",
      "instagram",
      "twitter",
      "linkedin",
      "google",
      "referral",
      "other",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    }
  ),
  referrer: z.string().optional(),
});
