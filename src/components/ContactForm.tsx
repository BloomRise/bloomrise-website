"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { BUDGET_OPTIONS, PROJECT_TYPES } from "@/lib/data";

type FormValues = {
  name: string;
  email: string;
  company: string;
  budget: string;
  projectType: string;
  message: string;
  // honeypot
  website: string;
};

type Status = "idle" | "submitting" | "success" | "error";

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-bg-base/60 px-4 py-3 text-sm text-ink-primary placeholder:text-ink-secondary/60 transition-colors focus:border-brand-purple focus:outline-none focus:ring-1 focus:ring-brand-purple";
const labelBase = "mb-1.5 block text-sm font-medium text-ink-primary";
const errorText = "mt-1 text-xs text-state-error";

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>();
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (data: FormValues) => {
    if (data.website) return; // honeypot tripped
    setStatus("submitting");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  if (status === "success") {
    return (
      <div className="surface-card flex flex-col items-center gap-4 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-state-success" />
        <h3 className="text-xl font-semibold text-ink-primary">Message sent</h3>
        <p className="max-w-sm text-sm text-ink-secondary">
          Thanks for reaching out. We&apos;ll get back to you at the email you
          provided, usually within one business day.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="text-sm font-semibold text-brand-cyan hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="surface-card space-y-5 p-6 sm:p-8" noValidate>
      {/* honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelBase}>
            Name
          </label>
          <input
            id="name"
            className={fieldBase}
            placeholder="Your name"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && <p className={errorText}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className={labelBase}>
            Email
          </label>
          <input
            id="email"
            type="email"
            className={fieldBase}
            placeholder="you@company.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
          />
          {errors.email && <p className={errorText}>{errors.email.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="company" className={labelBase}>
          Company <span className="text-ink-secondary">(optional)</span>
        </label>
        <input
          id="company"
          className={fieldBase}
          placeholder="Company name"
          {...register("company")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className={labelBase}>
            Budget
          </label>
          <select
            id="budget"
            className={fieldBase}
            defaultValue=""
            {...register("budget", { required: "Please select a budget" })}
          >
            <option value="" disabled>
              Select a range
            </option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          {errors.budget && <p className={errorText}>{errors.budget.message}</p>}
        </div>
        <div>
          <label htmlFor="projectType" className={labelBase}>
            Project type
          </label>
          <select
            id="projectType"
            className={fieldBase}
            defaultValue=""
            {...register("projectType", { required: "Please select a project type" })}
          >
            <option value="" disabled>
              Select a service
            </option>
            {PROJECT_TYPES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className={errorText}>{errors.projectType.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelBase}>
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className={`${fieldBase} resize-y`}
          placeholder="Tell us a little about your project and goals…"
          {...register("message", { required: "Please add a short message" })}
        />
        {errors.message && <p className={errorText}>{errors.message.message}</p>}
      </div>

      {status === "error" && (
        <div className="flex items-start gap-2 rounded-xl border border-state-error/30 bg-state-error/10 px-4 py-3 text-sm text-state-error">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Let&apos;s Build Something Great
            <Send className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
