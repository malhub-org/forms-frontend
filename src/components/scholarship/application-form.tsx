"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";

import FormHeading from "@/components/form-heading";
import SubmitButton from "@/components/submit-button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProgramme } from "@/hooks/use-programme";
import ProgrammeUnavailable from "@/components/programme-unavailable";
import { useToast } from "@/hooks/use-toast";
import { formSchemaScholarship } from "@/validators";
import { useState } from "react";
import { popup } from "@/lib/popup";
import {
  formatPrice,
  ScholarshipAnswers,
  submitApplication,
} from "@/lib/scholarship";
import Link from "next/link";
import { Checkbox } from "@/components/ui/checkbox";
import ApplicationsClosed from "./applications-closed";
import FeeNotice from "./fee-notice";

export default function ScholarshipApplicationForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const { programme, failed } = useProgramme("SCHOLARSHIP");
  const courses = programme?.courses ?? [];
  const fee = programme?.priceMinor
    ? `a one-time commitment fee of ${formatPrice(programme.priceMinor)}`
    : "a one-time commitment fee";

  const form = useForm<ScholarshipAnswers>({
    resolver: zodResolver(formSchemaScholarship),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
      background: "" as unknown as undefined,
      courseId: "" as unknown as undefined,
      source: "" as unknown as undefined,
      applicantDeclaration: false,
      agreeToTerms: false,
    },
  });

  async function onSubmit(answers: ScholarshipAnswers) {
    setLoading(true);

    try {
      await submitApplication(answers);

      popup
        .fire({
          icon: "success",
          iconColor: "#1f7a45",
          title: "Application received",
          text: `Thank you for applying, ${answers.firstName.trim()}. Our team will review your application and email you with an update. You do not need to pay anything now.`,
          confirmButtonText: "OK",
          allowOutsideClick: false,
        })
        .then((result) => {
          if (result.isConfirmed) {
            setTimeout(() => {
              window.location.reload();
            }, 500);
          }
        });

      form.reset();
    } catch (error) {
      toast({
        variant: "destructive",
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  }

  if (programme && !programme.applicationsOpen && programme.applicationDeadline) {
    return (
      <ApplicationsClosed
        name={programme.name}
        deadline={programme.applicationDeadline}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-[720px] p-6 lg:p-12"
    >
      <div className="mb-10">
        <FormHeading>
          {programme?.name ?? "Scholarship"} application
        </FormHeading>
        {failed && <ProgrammeUnavailable />}

        <p className="mt-3 text-base text-muted-foreground">
          Take the next step to become a highly sought-after tech enthusiast.
        </p>

        <FeeNotice fee={fee} />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                    <Input placeholder="Tunde" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                    <Input placeholder="Adeyemi" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email address</FormLabel>
                <FormControl>
                  <Input placeholder="tunde.adeyemi@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone number</FormLabel>
                  <FormControl>
                    <Input placeholder="0701 111 1111" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Ilorin, Lagos, or Abuja"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="background"
            render={({ field }) => (
              <FormItem>
                <FormLabel>What best describes you?</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    <SelectItem
                      value="SCHOOL_GRAD_UNI_PREP"
                      className="whitespace-normal"
                    >
                      School graduates looking for University Preparations
                    </SelectItem>
                    <SelectItem
                      value="SCHOOL_GRAD_CAREER_PREP"
                      className="whitespace-normal"
                    >
                      School graduates looking for Career Preparations
                    </SelectItem>
                    <SelectItem
                      value="UNI_GRAD_CAREER_ENRICHMENT"
                      className="whitespace-normal"
                    >
                      University graduates looking for Career Enrichment
                    </SelectItem>
                    <SelectItem
                      value="NON_TECH_SWITCH"
                      className="whitespace-normal"
                    >
                      Non-tech workers want to switch career
                    </SelectItem>
                    <SelectItem
                      value="TECH_ADVANCE"
                      className="whitespace-normal"
                    >
                      Tech workers want to advance career
                    </SelectItem>
                    <SelectItem value="OTHER" className="whitespace-normal">
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="courseId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Choose your preferred course</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    {courses.map(({ courseId, title }) => (
                      <SelectItem
                        key={courseId}
                        value={courseId}
                        className="whitespace-normal"
                      >
                        {title}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="source"
            render={({ field }) => (
              <FormItem>
                <FormLabel>How did you hear about us?</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    <SelectItem value="WHATSAPP" className="whitespace-normal">
                      WhatsApp
                    </SelectItem>
                    <SelectItem value="INSTAGRAM" className="whitespace-normal">
                      Instagram
                    </SelectItem>
                    <SelectItem value="TWITTER" className="whitespace-normal">
                      Twitter
                    </SelectItem>
                    <SelectItem value="LINKEDIN" className="whitespace-normal">
                      LinkedIn
                    </SelectItem>
                    <SelectItem value="GOOGLE" className="whitespace-normal">
                      Google
                    </SelectItem>
                    <SelectItem value="REFERRAL" className="whitespace-normal">
                      Referral
                    </SelectItem>
                    <SelectItem value="OTHER" className="whitespace-normal">
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              Applicant declaration
            </h3>
            <FormField
              control={form.control}
              name="applicantDeclaration"
              render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>
                      I have read the fee information. I understand that I pay
                      nothing to apply, and that if I am selected I must pay{" "}
                      {fee} to confirm my place. The fee is non-refundable.
                    </FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="agreeToTerms"
            render={({ field }) => (
              <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                <FormControl>
                  <Checkbox
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
                <div className="space-y-1 leading-none">
                  <FormLabel>
                    I have read and agree to the{" "}
                    <Link
                      href="https://malhub.org/term-and-condition/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-medium text-link underline underline-offset-4"
                    >
                      terms and conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="https://malhub.org/privacy-policy/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-medium text-link underline underline-offset-4"
                    >
                      privacy policy
                    </Link>
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />

          <SubmitButton loading={loading}>Submit application</SubmitButton>
        </form>
      </Form>
    </motion.div>
  );
}
