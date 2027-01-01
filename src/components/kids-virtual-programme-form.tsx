"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm } from "react-hook-form";
import FormHeading from "@/components/form-heading";
import SubmitButton from "@/components/submit-button";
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
import {
  KidsVirtualProgrammeApplication,
  kidsVirtualProgrammeSchema,
} from "@/validators";
import { useEffect, useState } from "react";
import Link from "next/link";
import { request } from "@/lib/api";
import { formatDate } from "@/lib/programmes";
import {
  openCheckout,
  startPayment,
  SubmittedApplication,
} from "@/lib/payments";
import { motion } from "framer-motion";
import KidsImportantRead from "./kids-important-read";
import { useProgramme } from "@/hooks/use-programme";
import ProgrammeUnavailable from "@/components/programme-unavailable";

export default function KidsVirtualProgrammeForm() {
  const { toast } = useToast();
  const { programme, failed } = useProgramme("KIDS_VIRTUAL");
  const [loading, setLoading] = useState(false);
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const form = useForm<KidsVirtualProgrammeApplication>({
    resolver: zodResolver(kidsVirtualProgrammeSchema),
    defaultValues: {
      parentFullName: "",
      parentEmail: "",
      parentPhone: "",
      city: "",
      preferredTime: "MORNING",
      numberOfChildren: "1",
      children: [{ fullName: "", age: "", gender: "MALE" }],
      agreeToTerms: false,
      confirmChildAge: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    name: "children",
    control: form.control,
  });

  const onSubmit = async (values: KidsVirtualProgrammeApplication) => {
    setLoading(true);

    try {
      const id =
        applicationId ??
        (
          await request<SubmittedApplication>("apply/kids-applications", {
            method: "POST",
            body: JSON.stringify({
              ...values,
              numberOfChildren: undefined,
              programmeKey: "KIDS_VIRTUAL",
            }),
          })
        ).id;
      setApplicationId(id);
      const payment = await startPayment("kids-applications", id);
      openCheckout(id, payment);
    } catch (error) {
      toast({
        variant: "destructive",
        description:
          error instanceof Error ? error.message : "Something went wrong",
      });
      setLoading(false);
    }
  };

  const watchNumberOfChildren = form.watch("numberOfChildren");

  useEffect(() => {
    const numChildren = parseInt(watchNumberOfChildren);
    const currentLength = fields.length;

    if (numChildren > currentLength) {
      for (let i = currentLength; i < numChildren; i++) {
        append({ fullName: "", age: "", gender: "MALE" });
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
          <FormHeading>
            Kids virtual programme application
          </FormHeading>

          <p className="mt-3 text-base text-muted-foreground">
            Start your child&apos;s exciting journey into the world of
            technology and coding.
          </p>
        </div>

        {failed && <ProgrammeUnavailable />}
        <KidsImportantRead type="virtual" programme={programme} />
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
            name="parentPhone"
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
            name="city"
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
            name="preferredTime"
            render={({ field }) => (
              <FormItem>
                <FormLabel>
                  Preferred time
                  {programme?.startDate &&
                    ` (classes start ${formatDate(programme.startDate)})`}
                </FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex flex-col space-y-1"
                  >
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="MORNING" />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Morning
                      </FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="AFTERNOON" />
                      </FormControl>
                      <FormLabel className="font-normal">
                        Afternoon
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
                              <RadioGroupItem value="MALE" />
                            </FormControl>
                            <FormLabel className="font-normal">Male</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="FEMALE" />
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

          <SubmitButton loading={loading}>Proceed to pay</SubmitButton>
        </form>
      </Form>
    </motion.div>
  );
}
