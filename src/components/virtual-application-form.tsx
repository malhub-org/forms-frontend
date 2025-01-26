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
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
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
// import { usePaystackPayment } from "react-paystack";
import Swal from "sweetalert2";
import { generateToken } from "@/lib/utils";

interface CustomField {
  display_name: string;
  value: string;
  variable_name: string;
}

interface Metadata {
  custom_fields: CustomField[];
}

interface PaystackConfig {
  reference: string;
  email: string;
  firstName: string;
  lastName: string;
  amount: number; // Amount in kobo (NGN)
  key: string;
  metadata: Metadata;
}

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
      course: "" as unknown as undefined,
      gender: "" as unknown as undefined,
      country: "",
      state: "",
      time: "" as unknown as undefined,
      source: "" as unknown as undefined,
      referrer: "",
    },
  });

  const config: PaystackConfig = {
    reference: new Date().getTime().toString(),
    email: form.getValues().email,
    firstName: form.getValues().firstName,
    lastName: form.getValues().lastName,
    amount: 7050000, // Amount in kobo (NGN)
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
    // Dynamically load Paystack script
    const script = document.createElement("script");
    script.src = "https://js.paystack.co/v1/inline.js";
    script.async = true;
    document.body.appendChild(script);

    // Cleanup the script on component unmount
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const handlePayment = (config: PaystackConfig) => {
    const handler = window.PaystackPop.setup({
      ...config,
      currency: "NGN",
      callback: function () {
        Swal.fire({
          icon: "success",
          title: "Payment Successful!",
          text: "Thank you for your payment! We'd get in touch with you soon.",
          focusConfirm: false,
        });

        form.reset();
      },
      onClose: () => {
        Swal.fire({
          icon: "warning",
          title: "Payment Incomplete",
          text: "You closed the payment dialog before completing the transaction. Please try again if you want to proceed.",
          focusConfirm: false,
        });
      },
    });

    console.log(handler, "handler...");

    // Open Paystack popup
    handler.openIframe();
  };

  async function onSubmit(values: z.infer<typeof formSchemaVirtual>) {
    setLoading(true);

    try {
      const token = generateToken("virtual");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/virtual-applications`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(values),
        }
      );

      const res = await response.json();

      if (res.status === "error") {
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
      className="overflow-scroll p-6 lg:p-12"
    >
      <div className="mb-12">
        <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
          Apply to our virtual programme
        </h2>

        <p className="text-sm text-gray-500 mt-3">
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
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input placeholder="John" {...field} />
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
                    <Input placeholder="Doe" {...field} />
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
                  <Input placeholder="john@example.com" {...field} />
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
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl>
                    <Input placeholder="(123) 456-7890" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="male" />
                      </FormControl>
                      <FormLabel className="font-normal">Male</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="female" />
                      </FormControl>
                      <FormLabel className="font-normal">Female</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="other" />
                      </FormControl>
                      <FormLabel className="font-normal">Other</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="country"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Country</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your country" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>State</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your state" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="time"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Preferred Time</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a time slot" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="morning_10am_12pm">
                      Morning - 10:00 AM - 12:00 PM WAT
                    </SelectItem>
                    <SelectItem value="afternoon_1pm_3pm">
                      Afternoon - 01:00 PM - 03:00 PM WAT
                    </SelectItem>
                    <SelectItem value="evening_5pm_7pm">
                      Evening - 5:00 PM - 7:00 PM WAT
                    </SelectItem>
                    <SelectItem value="evening_7pm_9pm">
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
                  <SelectContent>
                    <SelectItem value="frontend_coding">
                      Frontend Coding
                    </SelectItem>
                    <SelectItem value="backend_web_developer">
                      Backend Web Developer
                    </SelectItem>
                    <SelectItem value="ui_ux_design">UI/UX Design</SelectItem>
                    <SelectItem value="data_analytics">
                      Data Analytics
                    </SelectItem>
                    <SelectItem value="product_management">
                      Product Management
                    </SelectItem>
                    <SelectItem value="cybersecurity">Cybersecurity</SelectItem>
                    <SelectItem value="technical_writing">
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
                  <SelectContent>
                    <SelectItem value="whatsapp">WhatsApp</SelectItem>
                    <SelectItem value="instagram">Instagram</SelectItem>
                    <SelectItem value="twitter">Twitter</SelectItem>
                    <SelectItem value="linkedin">LinkedIn</SelectItem>
                    <SelectItem value="google">Google Search</SelectItem>
                    <SelectItem value="referral">Referral</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="referrer"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Who referred you?</FormLabel>
                <FormControl>
                  <Input placeholder="Referrer's name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <p className="text-sm text-gray-500 mb-4">
            Please note that you will be charged NGN70,500 for this course.
          </p>
          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Submitting..." : "Proceed to Pay"}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
