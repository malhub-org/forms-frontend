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
import { formSchemaCoWorkingSpace } from "@/validators";
import { useState } from "react";
import Link from "next/link";
import { Checkbox } from "./ui/checkbox";

export default function CoWorkingSpaceForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchemaCoWorkingSpace>>({
    resolver: zodResolver(formSchemaCoWorkingSpace),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      officeType: "" as unknown as undefined,
      duration: "" as unknown as undefined,
      agreeToTerms: false,
    },
  });

  async function onSubmit(values: z.infer<typeof formSchemaCoWorkingSpace>) {
    setLoading(true);

    try {
      const token = generateToken("work-space-789");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}workspaces`,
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
          Book a space with us today!
        </h2>

        <p className="text-sm text-gray-500 mt-3">
          Unlock Your Productivity Potential at our Co-Work Space!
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
                  <FormLabel>Last Name</FormLabel>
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
            name="officeType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Office Type</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="public_space">Public Space</SelectItem>
                    <SelectItem value="private_space">Private Space</SelectItem>
                    <SelectItem value="office_space">Office Space</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Duration</FormLabel>
                <Select onValueChange={field.onChange} {...field}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select an option" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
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
            {loading ? "Booking..." : "Book Space"}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
