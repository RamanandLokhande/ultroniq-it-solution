"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/contact";
import { INTERESTED_SERVICE_OPTIONS } from "@/data/ultroniq-data";
import { Button } from "@/components/common/Button";
import { cn } from "@/lib/utils";

interface SubmissionSuccessState {
  referenceId: string;
  service: string;
  companyName: string;
}

function resolveInitialService(param: string | null): string {
  if (!param) return "";
  const exact = INTERESTED_SERVICE_OPTIONS.find(
    (opt) => opt.toLowerCase() === param.toLowerCase()
  );
  if (exact) return exact;

  const partial = INTERESTED_SERVICE_OPTIONS.find((opt) =>
    opt.toLowerCase().includes(param.toLowerCase())
  );
  return partial ?? "";
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = resolveInitialService(searchParams.get("service"));

  const formStartedAtRef = React.useRef<number>(0);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [successData, setSuccessData] =
    React.useState<SubmissionSuccessState | null>(null);

  React.useEffect(() => {
    formStartedAtRef.current = Date.now();
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      companyName: "",
      businessEmail: "",
      phoneNumber: "",
      interestedService: initialService,
      message: "",
      website: "",
    },
  });

  React.useEffect(() => {
    if (initialService) {
      setValue("interestedService", initialService);
    }
  }, [initialService, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          formStartedAt: formStartedAtRef.current,
        }),
      });

      const payload = (await response.json()) as {
        success?: boolean;
        referenceId?: string;
        error?: string;
      };

      if (!response.ok || !payload.success) {
        setServerError(
          payload.error ||
            "Unable to submit your enquiry right now. Please verify your entries and try again."
        );
        return;
      }

      setSuccessData({
        referenceId: payload.referenceId || "ENQ-CONFIRMED",
        service: values.interestedService,
        companyName: values.companyName,
      });
      reset({
        fullName: "",
        companyName: "",
        businessEmail: "",
        phoneNumber: "",
        interestedService: "",
        message: "",
        website: "",
      });
      formStartedAtRef.current = Date.now();
    } catch {
      setServerError(
        "Network error while sending your enquiry. Please check your connection and try again."
      );
    }
  };

  if (successData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-blue-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
          Consultation Request Received
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
          Thank you for contacting Ultroniq IT Solution. Your enquiry for{" "}
          <strong className="font-semibold text-slate-900">
            {successData.companyName}
          </strong>{" "}
          regarding{" "}
          <strong className="font-semibold text-slate-900">
            {successData.service}
          </strong>{" "}
          has been logged for review by our team.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Reference Identifier
          </span>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-950">
            {successData.referenceId}
          </p>
        </div>

        <div className="mt-7">
          <Button
            type="button"
            variant="outline"
            onClick={() => setSuccessData(null)}
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        void handleSubmit(onSubmit)(event);
      }}
      noValidate
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10"
    >
      <div className="border-b border-slate-200 pb-5">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">
          Enterprise Consultation Form
        </h2>
        <p className="mt-1.5 text-sm text-slate-600">
          Share your infrastructure, security, hardware, or software
          requirements below.
        </p>
      </div>

      {serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Honeypot anti-spam field - hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-sm font-medium text-slate-900"
          >
            Full Name <span className="text-blue-700">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Rajesh Sharma"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
            className={cn(
              "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15",
              errors.fullName ? "border-red-400" : "border-slate-300"
            )}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-red-600">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Company Name */}
        <div>
          <label
            htmlFor="companyName"
            className="block text-sm font-medium text-slate-900"
          >
            Company Name <span className="text-blue-700">*</span>
          </label>
          <input
            id="companyName"
            type="text"
            autoComplete="organization"
            placeholder="Enterprise, PSU, or Organization"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "companyName-error" : undefined
            }
            {...register("companyName")}
            className={cn(
              "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15",
              errors.companyName ? "border-red-400" : "border-slate-300"
            )}
          />
          {errors.companyName && (
            <p id="companyName-error" className="mt-1.5 text-xs text-red-600">
              {errors.companyName.message}
            </p>
          )}
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="businessEmail"
            className="block text-sm font-medium text-slate-900"
          >
            Business Email <span className="text-blue-700">*</span>
          </label>
          <input
            id="businessEmail"
            type="email"
            autoComplete="email"
            placeholder="name@organization.com"
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={
              errors.businessEmail ? "businessEmail-error" : undefined
            }
            {...register("businessEmail")}
            className={cn(
              "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15",
              errors.businessEmail ? "border-red-400" : "border-slate-300"
            )}
          />
          {errors.businessEmail && (
            <p id="businessEmail-error" className="mt-1.5 text-xs text-red-600">
              {errors.businessEmail.message}
            </p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phoneNumber"
            className="block text-sm font-medium text-slate-900"
          >
            Phone Number <span className="text-blue-700">*</span>
          </label>
          <input
            id="phoneNumber"
            type="tel"
            autoComplete="tel"
            placeholder="+1 (555) 000-0000"
            aria-invalid={Boolean(errors.phoneNumber)}
            aria-describedby={
              errors.phoneNumber ? "phoneNumber-error" : undefined
            }
            {...register("phoneNumber")}
            className={cn(
              "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15",
              errors.phoneNumber ? "border-red-400" : "border-slate-300"
            )}
          />
          {errors.phoneNumber && (
            <p id="phoneNumber-error" className="mt-1.5 text-xs text-red-600">
              {errors.phoneNumber.message}
            </p>
          )}
        </div>
      </div>

      {/* Interested Service */}
      <div className="mt-5">
        <label
          htmlFor="interestedService"
          className="block text-sm font-medium text-slate-900"
        >
          Interested Service <span className="text-blue-700">*</span>
        </label>
        <select
          id="interestedService"
          aria-invalid={Boolean(errors.interestedService)}
          aria-describedby={
            errors.interestedService ? "interestedService-error" : undefined
          }
          {...register("interestedService")}
          className={cn(
            "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-950 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15",
            errors.interestedService ? "border-red-400" : "border-slate-300"
          )}
        >
          <option value="">Select a solution, service, or product</option>
          {INTERESTED_SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.interestedService && (
          <p
            id="interestedService-error"
            className="mt-1.5 text-xs text-red-600"
          >
            {errors.interestedService.message}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-slate-900"
        >
          Message <span className="text-blue-700">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Outline your current IT environment, scope, timeline, or specific infrastructure challenges..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
          className={cn(
            "mt-2 block w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-950 placeholder:text-slate-400 transition-colors focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/15",
            errors.message ? "border-red-400" : "border-slate-300"
          )}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-red-600">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-slate-500">
          Enquiries are routed securely to our enterprise consultation desk.
        </p>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Begin a Consultation</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
