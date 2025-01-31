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
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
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
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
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
});

export const formSchemaCoWorkingSpace = z.object({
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
  officeType: z.enum(["public_space", "private_space", "office_space"], {
    errorMap: () => ({
      message: "Please select an option.",
    }),
  }),
  duration: z.enum(["monthly", "weekly", "daily"], {
    errorMap: () => ({
      message: "Please select an option.",
    }),
  }),
});
