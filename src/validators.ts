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

export const formSchemaOnsite = z.object({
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
  city: z.string().min(2, {
    message: "City must be at least 2 characters.",
  }),
  gender: z.enum(["male", "female", "other"], {
    errorMap: () => ({
      message: "Please select one.",
    }),
  }),
  description: z.enum(
    [
      "school_grad_uni_prep",
      "school_grad_career_prep",
      "uni_grad_career_enrichment",
      "non_tech_switch",
      "tech_advance",
      "other",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    }
  ),
  level: z.enum(["beginner", "intermediate", "mid_expert", "expert", "other"], {
    errorMap: () => ({
      message: "Please select an option.",
    }),
  }),
  course: z.enum(
    [
      "cybersecurity",
      "frontend",
      "data_analysis",
      "backend",
      "fullstack_python",
      "fullstack_nodejs",
      "product_design",
      "product_management",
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
  additionalInfo: z.string().optional(),
  referrer: z.string().optional(),
});
