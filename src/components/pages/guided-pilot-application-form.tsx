"use client";

import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "submitting" | "success" | "error";

const inputClassName =
  "mt-1.5 w-full rounded-lg border border-border/70 bg-elevated px-3.5 py-2.5 text-sm text-ink shadow-soft placeholder:text-muted/70 focus-visible:border-signal-olive/45 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-signal-olive/35";

const labelClassName = "block text-sm font-medium text-ink";

export function GuidedPilotApplicationForm() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/pilot-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.get("fullName"),
          workEmail: formData.get("workEmail"),
          firmName: formData.get("firmName"),
          role: formData.get("role"),
          buildingCount: formData.get("buildingCount"),
          communicationPressure: formData.get("communicationPressure"),
          pilotLearnings: formData.get("pilotLearnings"),
        }),
      });

      if (!response.ok) {
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        className="panel-inset rounded-2xl p-6 md:p-8"
        role="status"
        aria-live="polite"
      >
        <p className="text-sm font-medium leading-relaxed text-ink">
          Thanks — your guided pilot interest has been received. We&apos;ll review fit and
          follow up with next steps.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="panel-inset space-y-5 rounded-2xl p-6 md:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="fullName" className={labelClassName}>
            Full name <span className="text-signal-rust">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="workEmail" className={labelClassName}>
            Work email <span className="text-signal-rust">*</span>
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="firmName" className={labelClassName}>
            Firm / company name <span className="text-signal-rust">*</span>
          </label>
          <input
            id="firmName"
            name="firmName"
            type="text"
            autoComplete="organization"
            required
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="role" className={labelClassName}>
            Role <span className="text-signal-rust">*</span>
          </label>
          <input
            id="role"
            name="role"
            type="text"
            autoComplete="organization-title"
            required
            placeholder="e.g. Principal, Director of Operations"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="buildingCount" className={labelClassName}>
            Number of buildings under management <span className="text-signal-rust">*</span>
          </label>
          <input
            id="buildingCount"
            name="buildingCount"
            type="text"
            required
            inputMode="numeric"
            placeholder="e.g. 24"
            className={inputClassName}
          />
        </div>
      </div>

      <div>
        <label htmlFor="communicationPressure" className={labelClassName}>
          Main communication pressure
        </label>
        <textarea
          id="communicationPressure"
          name="communicationPressure"
          rows={3}
          placeholder="Optional — e.g. recurring owner complaints, committee escalation, documentation gaps"
          className={cn(inputClassName, "resize-y min-h-[5.5rem]")}
        />
      </div>

      <div>
        <label htmlFor="pilotLearnings" className={labelClassName}>
          What would you want to learn from a guided pilot?
        </label>
        <textarea
          id="pilotLearnings"
          name="pilotLearnings"
          rows={3}
          placeholder="Optional — e.g. portfolio pressure visibility, safer response support, operational record gaps"
          className={cn(inputClassName, "resize-y min-h-[5.5rem]")}
        />
      </div>

      {status === "error" ? (
        <p className="text-sm leading-relaxed text-signal-rust" role="alert">
          Something went wrong. Please try again or{" "}
          <a
            href={`mailto:${siteConfig.pilotContactEmail}`}
            className="font-medium text-ink underline-offset-4 hover:underline"
          >
            email us directly
          </a>
          .
        </p>
      ) : null}

      <div className="space-y-3 pt-1">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-surface shadow-soft transition-[background-color,transform] hover:bg-ink-soft active:scale-[0.99] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? "Submitting…" : siteConfig.pilotCta}
        </button>
        <p className="text-[0.8125rem] leading-relaxed text-muted">
          Submitting interest does not connect your inbox or share customer communications.
          Guided setup only begins after review and consent.
        </p>
        <p className="text-[0.8125rem] leading-relaxed text-muted">
          Having trouble applying? Email us at{" "}
          <a
            href={`mailto:${siteConfig.pilotContactEmail}`}
            className="font-medium text-ink underline-offset-4 hover:underline"
          >
            {siteConfig.pilotContactEmail}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
