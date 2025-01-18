"use server";

import { z } from "zod";

const formSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  course: z.enum([
    "frontend_coding",
    "backend_web_developer",
    "ui_ux_design",
    "data_analytics",
    "product_management",
    "cybersecurity",
    "technical_writing",
  ]),
  gender: z.enum(["male", "female", "other"]),
  country: z.string().min(2),
  state: z.string().min(2),
  time: z.enum([
    "morning_10am_12pm",
    "afternoon_1pm_3pm",
    "evening_5pm_7pm",
    "evening_7pm_9pm",
  ]),
  source: z.enum([
    "whatsapp",
    "instagram",
    "twitter",
    "linkedin",
    "google",
    "referral",
    "other",
  ]),
  referrer: z.string().optional(),
});

export async function submitApplication(formData: FormData) {
  const validatedFields = formSchema.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    course: formData.get("course"),
    gender: formData.get("gender"),
    country: formData.get("country"),
    state: formData.get("state"),
    time: formData.get("time"),
    source: formData.get("source"),
    referrer: formData.get("referrer"),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: "Invalid form data. Please check your inputs.",
      validationErrors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const response = await fetch(`${process.env.API_URL}/virtual-application`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(validatedFields.data),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        error:
          errorData.message ||
          "An error occurred while submitting the application.",
        serverError: errorData,
      };
    }

    const result = await response.json();
    return {
      success: true,
      message: result.message || "Application submitted successfully!",
    };
  } catch (error) {
    console.error("Error submitting application:", error);
    return {
      success: false,
      error: "An unexpected error occurred. Please try again later.",
      serverError: error instanceof Error ? error.message : String(error),
    };
  }
}
