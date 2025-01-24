"use server";

import { formSchemaOnsite, formSchemaVirtual } from "@/validators";

export async function submitVirtualApplication(formData: FormData) {
  const validatedFields = formSchemaVirtual.safeParse({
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
    const response = await fetch(
      `${process.env.API_URL}/virtual-applications`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validatedFields.data),
      }
    );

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

export async function submitOnsiteApplication(formData: FormData) {
  const validatedFields = formSchemaOnsite.safeParse({
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    city: formData.get("city"),
    gender: formData.get("gender"),
    description: formData.get("description"),
    level: formData.get("level"),
    course: formData.get("course"),
    source: formData.get("source"),
    additionalInfo: formData.get("additionalInfo"),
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
    const response = await fetch(`${process.env.API_URL}/onsite-applications`, {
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
