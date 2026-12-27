"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import { Button } from "./ui/button";
import { Checkbox } from "@/components/ui/checkbox";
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
import { useToast } from "@/hooks/use-toast";
import { KidsVirtualProgrammeApplication } from "@/types/application";
import { kidsVirtualProgrammeSchema } from "@/validators";
import { useEffect, useState } from "react";
import Link from "next/link";
import { PaystackConfig } from "@/types/paystack";
import { popup } from "@/lib/popup";
import { motion } from "framer-motion";
import KidsImportantRead from "./kids-important-read";

export default function KidsVirtualProgrammeForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const form = useForm<KidsVirtualProgrammeApplication>({
    resolver: zodResolver(kidsVirtualProgrammeSchema),
    defaultValues: {
      parentFullName: "",
      parentEmail: "",
      parentMobileNumber: "",
      cityOfResidence: "",
      preferredDateTime: "morning",
      numberOfChildren: "1",
      children: [{ fullName: "", age: "", gender: "male" }],
      agreeToTerms: false,
      confirmChildAge: false,
    },
  });

  const calculateAmount = (numberOfChildren: string) => {
    const count = parseInt(numberOfChildren);
    if (count === 1) {
      return 60000 * 100;
    }
    return count * (59000 * 100);
  };

  const config: PaystackConfig = {
    reference: new Date().getTime().toString(),
    email: form.getValues().parentEmail,
    firstName: form.getValues().parentFullName,
    lastName: "",
    amount: calculateAmount(form.getValues().numberOfChildren),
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

  const { fields, append, remove } = useFieldArray({
    name: "children",
    control: form.control,
  });

  const onSubmit = async (values: KidsVirtualProgrammeApplication) => {
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}kids-virtual-applications`,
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
        amount: calculateAmount(values.numberOfChildren),
        metadata: {
          custom_fields: [
            {
              display_name: "applicationId",
              value: applicationId,
              variable_name: "applicationId",
            },
            {
              display_name: "applicationType",
              value: "kids-virtual",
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
      for (let i = currentLength; i < numChildren; i++) {
        append({ fullName: "", age: "", gender: "male" });
      }
    } else if (numChildren < currentLength) {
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
      className="mx-auto max-w-[720px] p-6 lg:p-12"
    >
      <div className="mb-10">
        <div>
          <h1 className="font-title text-[28px] font-semibold leading-tight tracking-[-0.02em] text-foreground lg:text-[34px]">
            Kids virtual programme application
          </h1>

          <p className="mt-3 text-base text-muted-foreground">
            Start your child&apos;s exciting journey into the world of
            technology and coding.
          </p>
        </div>

        <KidsImportantRead type="virtual" />
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="parentFullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Parent&apos;s full name</FormLabel>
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
                <FormLabel>Parent&apos;s email</FormLabel>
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
                <FormLabel>Parent&apos;s mobile number</FormLabel>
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
                <FormLabel>City of residence</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Ilorin, Lagos, or Abuja" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="preferredDateTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Choose preferred date and time</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="morning" />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Starts July 20th (10:30am - 12:30pm)
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="afternoon" />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Starts July 20th (2:00pm - 4:00pm)
                      </FormLabel>
                    </FormItem>
                  </RadioGroup>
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
            <h3 className="font-semibold">Child/children details</h3>
            <p className="text-sm text-muted-foreground">
              Please fill in the child&apos;s name exactly as you would want it
              to appear on their certificate
            </p>

            {fields.map((field, index) => (
              <div key={field.id} className="space-y-4 rounded-[18px] border bg-card p-5">
                <FormField
                  control={form.control}
                  name={`children.${index}.fullName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Child&apos;s full name</FormLabel>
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
                      <FormLabel>How old is this child?</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 8" type="number" min="6" {...field} />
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
                      <FormLabel>Child&apos;s gender</FormLabel>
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
                    I confirm that my child/children are at least 6 years old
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
