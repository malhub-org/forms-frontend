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
import { generateToken } from "@/lib/utils";
import { PaystackConfig } from "@/types/paystack";
import Swal from "sweetalert2";
import { motion } from "framer-motion";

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
    // Amount in kobo (NGN)
    if (count === 1) {
      return 25000 * 100; // ₦25,000 for one child
    }
    return count * (23500 * 100); // ₦23,500 per child for multiple children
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
        }).then((result) => {
          if (result.isConfirmed) {
            window.location.reload();
          }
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

    // Open Paystack popup
    handler.openIframe();
  };

  const { fields, append, remove } = useFieldArray({
    name: "children",
    control: form.control,
  });

  const onSubmit = async (values: KidsVirtualProgrammeApplication) => {
    setLoading(true);

    try {
      const token = generateToken("kids-virtual-101112");

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}kids-virtual-applications`,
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

      const applicationId = res.data._id;

      console.log(applicationId, "applicationId...");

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
            Kids Virtual Programme Application
          </h1>

          <p className="text-sm text-gray-500 mt-3">
            Start your child's exciting journey into the world of technology and
            coding.
          </p>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg mt-4">
          <h2 className="font-semibold mb-2">
            Please Read Before Filling the Form
          </h2>
          <p className="mb-2">
            To join the online class you will need the following:
          </p>
          <ul className="list-disc pl-5 mb-4">
            <li>Laptop or desktop with webcam and headphones</li>
            <li>Google Meet app</li>
            <li>Fast Internet Connection (4G recommended)</li>
            <li>Distraction-free area for your kids</li>
          </ul>
          <p className="mb-2">
            Monthly Tuition is ₦25,000 for one child. If you have more than one
            child, you enjoy sibling discount - each child pays ₦23,500.
          </p>
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="parentFullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Parent's Full Name</FormLabel>
                <FormControl>
                  <Input {...field} />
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
                <FormLabel>Parent's Email</FormLabel>
                <FormControl>
                  <Input type="email" {...field} />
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
                <FormLabel>Parent's Mobile Number</FormLabel>
                <FormControl>
                  <Input type="tel" {...field} />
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
                  <Input {...field} />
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
                <FormLabel>Choose Preferred Date and Time</FormLabel>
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
            <h3 className="font-semibold">Child/Children Details</h3>
            <p className="text-sm text-gray-500">
              Please fill in the child's name exactly as you would want it to
              appear on their certificate
            </p>

            {fields.map((field, index) => (
              <div key={field.id} className="space-y-4 p-4 border rounded-lg">
                <FormField
                  control={form.control}
                  name={`children.${index}.fullName`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Child's Full Name</FormLabel>
                      <FormControl>
                        <Input {...field} />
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
                        <Input type="number" min="6" {...field} />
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
                      <FormLabel>Child's Gender</FormLabel>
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
                    I confirm that my child/children are at least 6 years old
                  </FormLabel>
                </div>
              </FormItem>
            )}
          />

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Submitting..." : "Proceed to Pay"}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
