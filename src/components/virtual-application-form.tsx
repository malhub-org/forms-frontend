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
import { formSchemaVirtual } from "@/validators";
import { useEffect, useState } from "react";
import { popup } from "@/lib/popup";
import Link from "next/link";
import { PaystackConfig } from "@/types/paystack";
import { Checkbox } from "./ui/checkbox";

export default function VirtualApplicationForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchemaVirtual>>({
    resolver: zodResolver(formSchemaVirtual),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
      description: "" as unknown as undefined,
      course: "" as unknown as undefined,
      time: "" as unknown as undefined,
      source: "" as unknown as undefined,
      agreeToTerms: false,
    },
  });

  const config: PaystackConfig = {
    reference: new Date().getTime().toString(),
    email: form.getValues().email,
    firstName: form.getValues().firstName,
    lastName: form.getValues().lastName,
    amount: 9950000,
    key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY!,
    metadata: {
      custom_fields: [
        {
          display_name: "applicationId",
          value: "",
          variable_name: "applicationId",
        },
      ],
    },
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePayment = (config: PaystackConfig) => {
    const handler = window.PaystackPop.setup({
      ...config,
      currency: "NGN",
      callback: function () {
        popup.fire({
          icon: "success",
          iconColor: "#1f7a45",
          title: "Payment successful",
          text: "Thank you for your payment! We'd get in touch with you soon.",
          confirmButtonText: "OK",
          allowOutsideClick: false,
        }).then((result) => {
          if (result.isConfirmed) {
            setTimeout(() => {
              window.location.reload();
            }, 500);
          }
        });

        form.reset();
      },
      onClose: () => {
        popup.fire({
          icon: "warning",
          iconColor: "#ffc83d",
          title: "Payment incomplete",
          text: "You closed the payment dialog before completing the transaction. Please try again if you want to proceed.",
        });
      },
    });

    handler.openIframe();
  };

  async function onSubmit(values: z.infer<typeof formSchemaVirtual>) {
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}virtual-applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(values),
        }
      );

      const res = await response.json();

      if (res.status === "error" || res.status === "fail") {
        throw new Error(res.message);
      }

      const applicationId = res.data._id;

      const updatedConfig = {
        ...config,
        metadata: {
          custom_fields: [
            {
              display_name: "applicationId",
              value: applicationId,
              variable_name: "applicationId",
            },
            {
              display_name: "applicationType",
              value: "virtual",
              variable_name: "applicationType",
            },
          ],
        },
      };

      handlePayment(updatedConfig);
    } catch (error) {
      console.log(error);
      toast({
        variant: "destructive",
        description:
          error instanceof Error ? error.message : "Something went wrong",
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
      className="mx-auto max-w-[720px] p-6 lg:p-12"
    >
      <div className="mb-10">
        <h1 className="font-title text-[28px] font-semibold leading-tight tracking-[-0.02em] text-foreground lg:text-[34px]">
          Apply to our virtual programme
        </h1>

        <p className="mt-3 text-base text-muted-foreground">
          Take the next step to become a highly sought-after tech enthusiast.
        </p>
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
                <FormLabel>Choose your preferred course</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a course" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    <SelectItem
                      value="frontend_coding"
                      className="whitespace-normal"
                    >
                      Frontend Coding
                    </SelectItem>
                    <SelectItem
                      value="backend_web_developer"
                      className="whitespace-normal"
                    >
                      Backend Web Developer
                    </SelectItem>
                    <SelectItem
                      value="ui_ux_design"
                      className="whitespace-normal"
                    >
                      UI/UX Design
                    </SelectItem>
                    <SelectItem
                      value="data_analytics"
                      className="whitespace-normal"
                    >
                      Data Analytics
                    </SelectItem>
                    <SelectItem
                      value="product_management"
                      className="whitespace-normal"
                    >
                      Product Management
                    </SelectItem>
                    <SelectItem
                      value="cybersecurity"
                      className="whitespace-normal"
                    >
                      Cybersecurity
                    </SelectItem>
                    <SelectItem
                      value="technical_writing"
                      className="whitespace-normal"
                    >
                      Technical Writing
                    </SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred time</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-w-[350px] lg:max-w-full">
                    <SelectItem
                      value="morning_10am_12pm"
                      className="whitespace-normal"
                    >
                      Morning - 10:00 AM - 12:00 PM WAT
                    </SelectItem>
                    <SelectItem value="afternoon_1pm_3pm">
                      Afternoon - 01:00 PM - 03:00 PM WAT
                    </SelectItem>
                    <SelectItem
                      value="evening_5pm_7pm"
                      className="whitespace-normal"
                    >
                      Evening - 5:00 PM - 7:00 PM WAT
                    </SelectItem>
                    <SelectItem
                      value="evening_7pm_9pm"
                      className="whitespace-normal"
                    >
                      Evening - 7:00 PM - 9:00 PM WAT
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
                <FormLabel>How did you hear about us?</FormLabel>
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
                      Google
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

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Submitting..." : "Proceed to pay"}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
