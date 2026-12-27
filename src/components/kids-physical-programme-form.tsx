"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { KidsPhysicalProgrammeApplication } from "@/types/application";
import { kidsPhysicalProgrammeSchema } from "@/validators";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import KidsImportantRead from "./kids-important-read";
import { Button } from "./ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export default function KidsPhysicalProgrammeForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const form = useForm<KidsPhysicalProgrammeApplication>({
    resolver: zodResolver(kidsPhysicalProgrammeSchema),
    defaultValues: {
      parentFullName: "",
      parentEmail: "",
      parentMobileNumber: "",
      cityOfResidence: "",
      numberOfChildren: "1",
      children: [{ fullName: "", age: "", gender: "male" }],
      agreeToTerms: false,
      confirmChildAge: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    name: "children",
    control: form.control,
  });

  const onSubmit = async (values: KidsPhysicalProgrammeApplication) => {
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}kids-physical-applications`,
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
  };

  const watchNumberOfChildren = form.watch("numberOfChildren");

  useEffect(() => {
    const numChildren = parseInt(watchNumberOfChildren);
    const currentLength = fields.length;

    if (numChildren > currentLength) {
      // Add more child fields
      for (let i = currentLength; i < numChildren; i++) {
        append({ fullName: "", age: "", gender: "male" });
      }
    } else if (numChildren < currentLength) {
      // Remove excess child fields
      for (let i = currentLength - 1; i >= numChildren; i--) {
        remove(i);
      }
    }
  }, [watchNumberOfChildren, fields.length, append, remove]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="overflow-scroll p-6 lg:p-12"
    >
      <div className="mb-12">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground">
            Kids Physical Programme Application
          </h1>

          <p className="text-sm text-gray-500 mt-3">
            Start your child&apos;s exciting journey into the world of
            technology and coding.
          </p>
        </div>

        <KidsImportantRead type="physical" />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="parentFullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Parent&apos;s Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="Tunde Adeyemi" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="parentEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Parent&apos;s Email</FormLabel>
                <FormControl>
                  <Input placeholder="tunde.adeyemi@example.com" type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="parentMobileNumber"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Parent&apos;s Mobile Number</FormLabel>
                <FormControl>
                  <Input placeholder="0701 111 1111" type="tel" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="cityOfResidence"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City of Residence</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Ilorin, Lagos, or Abuja" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="numberOfChildren"
            render={({ field }) => (
              <FormItem>
                <FormLabel>How many children are you enrolling?</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select number of children" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {["1", "2", "3", "4", "5"].map((num) => (
                      <SelectItem key={num} value={num}>
                        {num}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="space-y-4">
            <h3 className="font-semibold">Child/Children Details</h3>
            <p className="text-sm text-gray-500">
              Please fill in the child&apos;s name exactly as you would want it
              to appear on their certificate
            </p>

            {fields.map((field, index) => (
              <div key={field.id} className="space-y-4 p-4 border rounded-lg">
                <FormField
                  control={form.control}
                  name={`children.${index}.fullName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Child&apos;s Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Temi Adeyemi" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`children.${index}.age`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>How old is this Child?</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 8" type="number" min="5" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name={`children.${index}.gender`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Child&apos;s Gender</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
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
                            <FormLabel className="font-normal">
                              Female
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            ))}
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

          <FormField
            control={form.control}
            name="confirmChildAge"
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
                    I confirm that my child/children are at least 5 years old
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
