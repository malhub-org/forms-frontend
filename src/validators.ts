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
    },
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
    },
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
    },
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
    },
  ),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

export const formSchemaOnsite = z.object({
  firstName: z.string().min(2, {
    message: "First name must be at least 2 characters.",
  }),
  otherNames: z.string().trim().optional(),
  lastName: z.string().min(2, {
    message: "Last name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  phone: z.string().min(10, {
    message: "Please enter a valid phone number.",
  }),
  guarantorPhone: z.string().min(10, {
    message: "Please enter a valid guarantor phone number.",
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
    },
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
      "ui_ux_design_no_code",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    },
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
    },
  ),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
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
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
});

const childSchema = z.object({
  fullName: z.string().min(1, "Child's full name is required"),
  age: z
    .string()
    .min(1, "Child's age is required")
    .refine((val) => parseInt(val) >= 6, "Child must be at least 6 years old"),
  gender: z.enum(["male", "female"], {
    required_error: "Please select the child's gender",
  }),
});

export const kidsVirtualProgrammeSchema = z.object({
  parentFullName: z.string().min(1, "Parent's full name is required"),
  parentEmail: z.string().email("Invalid email address"),
  parentMobileNumber: z.string().min(1, "Parent's mobile number is required"),
  cityOfResidence: z.string().min(1, "City of residence is required"),
  preferredDateTime: z.enum(["morning", "afternoon"], {
    required_error: "Please select your preferred time",
  }),
  numberOfChildren: z.enum(["1", "2", "3", "4", "5"], {
    required_error: "Please select the number of children",
  }),
  children: z.array(childSchema),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  confirmChildAge: z.boolean().refine((val) => val === true, {
    message: "You must confirm that your children are at least 6 years old",
  }),
});

const physicalChildSchema = z.object({
  fullName: z.string().min(1, "Child's full name is required"),
  age: z
    .string()
    .min(1, "Child's age is required")
    .refine((val) => parseInt(val) >= 5, "Child must be at least 5 years old"),
  gender: z.enum(["male", "female"], {
    required_error: "Please select the child's gender",
  }),
});

export const kidsPhysicalProgrammeSchema = z.object({
  parentFullName: z.string().min(1, "Parent's full name is required"),
  parentEmail: z.string().email("Invalid email address"),
  parentMobileNumber: z.string().min(1, "Parent's mobile number is required"),
  cityOfResidence: z.string().min(1, "City of residence is required"),
  numberOfChildren: z.enum(["1", "2", "3", "4", "5"], {
    required_error: "Please select the number of children",
  }),
  children: z.array(physicalChildSchema),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  confirmChildAge: z.boolean().refine((val) => val === true, {
    message: "You must confirm that your children are at least 5 years old",
  }),
});

export const formSchemaScholarship = formSchemaVirtual
  .omit({ time: true })
  .extend({
    course: z.enum(["ai_automation", "cybersecurity", "data_analytics"], {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    }),
    applicantDeclaration: z.boolean().refine((val) => val === true, {
      message: "You must accept the applicant declaration",
    }),
  });
