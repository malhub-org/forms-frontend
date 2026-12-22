"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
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
import { useToast } from "@/hooks/use-toast";
import { generateToken } from "@/lib/utils";
import { formSchemaOnsite } from "@/validators";
import { useState } from "react";
import Link from "next/link";
import { Checkbox } from "./ui/checkbox";

export default function OnsiteApplicationForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchemaOnsite>>({
    resolver: zodResolver(formSchemaOnsite),
    defaultValues: {
      firstName: "",
      otherNames: "",
      lastName: "",
      email: "",
      phone: "",
      guarantorPhone: "",
      location: "",
      description: "" as unknown as undefined,
      course: "" as unknown as undefined,
      source: "" as unknown as undefined,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchemaOnsite>) {
    setLoading(true);

    try {
      const token = generateToken("onsite-123");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}onsite-applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        },
      );

      const res = await response.json();

      if (res.status === "error" || res.status === "fail") {
        throw new Error(res.message);
      }

      toast({
        variant: "success",
        description: res.message,
      });

      form.reset();
      setTimeout(() => {
        window.location.reload();
      }, 500);
    } catch (error) {
      console.log(error);
      toast({
        variant: "destructive",
        description:
          error instanceof Error ? error.message : "something went wrong",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="overflow-scroll p-6 lg:p-12"
    >
      <div className="mb-12">
        <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
          Apply to our onsite programme
        </h2>

        <p className="text-sm text-gray-500 mt-3">
          Take the next step to become a highly sought-after tech enthusiast.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Tunde" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="otherNames"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Other Names</FormLabel>
                  <FormControl>
                    <Input placeholder="Oluwaseun" {...field} />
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
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Adeyemi" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="0701 111 1111" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="guarantorPhone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Guarantor Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="0802 222 2222" {...field} />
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
                <FormLabel>Email Address</FormLabel>
                <FormControl>
                  <Input placeholder="tunde.adeyemi@example.com" {...field} />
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
          <FormField
            control={form.control}
            name="description"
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
                      value="school_grad_uni_prep"
                      className="whitespace-normal"
                    >
                      School graduates looking for University Preparations
                    </SelectItem>
                    <SelectItem
                      value="school_grad_career_prep"
                      className="whitespace-normal"
                    >
                      School graduates looking for Career Preparations
                    </SelectItem>
                    <SelectItem
                      value="uni_grad_career_enrichment"
                      className="whitespace-normal"
                    >
                      University graduates looking for Career Enrichment
                    </SelectItem>
                    <SelectItem
                      value="non_tech_switch"
                      className="whitespace-normal"
                    >
                      Non-tech workers want to switch career
                    </SelectItem>
                    <SelectItem
                      value="tech_advance"
                      className="whitespace-normal"
                    >
                      Tech workers want to advance career
                    </SelectItem>
                    <SelectItem value="other" className="whitespace-normal">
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
            name="course"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Choose your preferred Course</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    <SelectItem
                      value="cybersecurity"
                      className="whitespace-normal"
                    >
                      Cybersecurity
                    </SelectItem>
                    <SelectItem value="frontend" className="whitespace-normal">
                      Frontend Development
                    </SelectItem>
                    <SelectItem
                      value="data_analysis"
                      className="whitespace-normal"
                    >
                      Data Analysis
                    </SelectItem>
                    <SelectItem value="backend" className="whitespace-normal">
                      Backend Development
                    </SelectItem>
                    <SelectItem
                      value="fullstack_python"
                      className="whitespace-normal"
                    >
                      Full Stack Development (Python)
                    </SelectItem>
                    <SelectItem
                      value="fullstack_nodejs"
                      className="whitespace-normal"
                    >
                      Full Stack Development (NodeJs)
                    </SelectItem>
                    <SelectItem
                      value="product_design"
                      className="whitespace-normal"
                    >
                      Product Design (UIUX)
                    </SelectItem>
                    <SelectItem
                      value="product_management"
                      className="whitespace-normal"
                    >
                      Product Management
                    </SelectItem>
                    <SelectItem
                      value="ui_ux_design_no_code"
                      className="whitespace-normal"
                    >
                      UI/UX Design & No-Code Development
                    </SelectItem>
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
                <FormLabel>How do you hear about us?</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    <SelectItem value="whatsapp" className="whitespace-normal">
                      WhatsApp
                    </SelectItem>
                    <SelectItem value="instagram" className="whitespace-normal">
                      Instagram
                    </SelectItem>
                    <SelectItem value="twitter" className="whitespace-normal">
                      Twitter
                    </SelectItem>
                    <SelectItem value="linkedin" className="whitespace-normal">
                      LinkedIn
                    </SelectItem>
                    <SelectItem value="google" className="whitespace-normal">
                      Google Search
                    </SelectItem>
                    <SelectItem value="referral" className="whitespace-normal">
                      Referral
                    </SelectItem>
                    <SelectItem value="other" className="whitespace-normal">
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
                      className="text-[var(--primary)] hover:underline font-semibold"
                    >
                      Terms and Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="https://malhub.org/privacy-policy/"
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-[var(--primary)] hover:underline font-semibold"
                    >
                      Privacy Policy
                    </Link>
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
