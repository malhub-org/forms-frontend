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
  courseId: z.string().min(1, {
    message: "Please select an option.",
  }),
  location: z.string().min(2, {
    message: "Location must be at least 2 characters.",
  }),
  background: z.enum(
    [
      "SCHOOL_GRAD_UNI_PREP",
      "SCHOOL_GRAD_CAREER_PREP",
      "UNI_GRAD_CAREER_ENRICHMENT",
      "NON_TECH_SWITCH",
      "TECH_ADVANCE",
      "OTHER",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    },
  ),
  classTime: z.string().min(1, {
    message: "Please select an option.",
  }),
  source: z.enum(
    [
      "WHATSAPP",
      "INSTAGRAM",
      "TWITTER",
      "LINKEDIN",
      "GOOGLE",
      "REFERRAL",
      "OTHER",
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
  background: z.enum(
    [
      "SCHOOL_GRAD_UNI_PREP",
      "SCHOOL_GRAD_CAREER_PREP",
      "UNI_GRAD_CAREER_ENRICHMENT",
      "NON_TECH_SWITCH",
      "TECH_ADVANCE",
      "OTHER",
    ],
    {
      errorMap: () => ({
        message: "Please select an option.",
      }),
    },
  ),
  courseId: z.string().min(1, {
    message: "Please select an option.",
  }),
  source: z.enum(
    [
      "WHATSAPP",
      "INSTAGRAM",
      "TWITTER",
      "LINKEDIN",
      "GOOGLE",
      "REFERRAL",
      "OTHER",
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
  officeType: z.enum(["PUBLIC_SPACE", "PRIVATE_SPACE", "OFFICE_SPACE"], {
    errorMap: () => ({
      message: "Please select an option.",
    }),
  }),
  duration: z.enum(["MONTHLY", "WEEKLY", "DAILY"], {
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
  gender: z.enum(["MALE", "FEMALE"], {
    required_error: "Please select the child's gender",
  }),
});

export const kidsVirtualProgrammeSchema = z.object({
  parentFullName: z.string().min(1, "Parent's full name is required"),
  parentEmail: z.string().email("Invalid email address"),
  parentPhone: z.string().min(1, "Parent's mobile number is required"),
  city: z.string().min(1, "City of residence is required"),
  preferredTime: z.enum(["MORNING", "AFTERNOON"], {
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
    .refine((val) => parseInt(val) >= 6, "Child must be at least 6 years old"),
  gender: z.enum(["MALE", "FEMALE"], {
    required_error: "Please select the child's gender",
  }),
});

export const kidsPhysicalProgrammeSchema = z.object({
  parentFullName: z.string().min(1, "Parent's full name is required"),
  parentEmail: z.string().email("Invalid email address"),
  parentPhone: z.string().min(1, "Parent's mobile number is required"),
  city: z.string().min(1, "City of residence is required"),
  numberOfChildren: z.enum(["1", "2", "3", "4", "5"], {
    required_error: "Please select the number of children",
  }),
  children: z.array(physicalChildSchema),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  confirmChildAge: z.boolean().refine((val) => val === true, {
    message: "You must confirm that your children are at least 6 years old",
  }),
});

export const formSchemaScholarship = formSchemaVirtual
  .omit({ classTime: true })
  .extend({
    applicantDeclaration: z.boolean().refine((val) => val === true, {
      message: "You must accept the applicant declaration",
    }),
  });

export type KidsVirtualProgrammeApplication = z.infer<typeof kidsVirtualProgrammeSchema>;

export type KidsPhysicalProgrammeApplication = z.infer<typeof kidsPhysicalProgrammeSchema>;
