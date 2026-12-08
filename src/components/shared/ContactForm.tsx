"use client";

import { Send } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { type FormEvent, useState } from "react";
import { z } from "zod";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Field = {
  name: string;
  label: string;
  required?: boolean;
  type?: "text" | "email" | "tel" | "textarea";
  placeholder?: string;
  half?: boolean;
  autoComplete?: string;
};

const FIELDS: Record<"contact" | "mentor", Field[]> = {
  contact: [
    { name: "firstName", label: "First name", required: true, half: true, autoComplete: "given-name" },
    { name: "lastName", label: "Last name", required: true, half: true, autoComplete: "family-name" },
    { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
    { name: "subject", label: "Subject", required: true, placeholder: "What is this regarding?" },
    {
      name: "message",
      label: "Message",
      type: "textarea",
      required: true,
      placeholder: "Begin wherever feels natural…",
    },
  ],
  mentor: [
    { name: "firstName", label: "First name", required: true, half: true, autoComplete: "given-name" },
    { name: "lastName", label: "Last name", required: true, half: true, autoComplete: "family-name" },
    { name: "email", label: "Email", type: "email", required: true, half: true, autoComplete: "email" },
    { name: "phone", label: "Phone", type: "tel", half: true, placeholder: "(XXX) XXX-XXXX", autoComplete: "tel" },
    { name: "occupation", label: "Current occupation", required: true, placeholder: "Your job or profession" },
    {
      name: "experience",
      label: "Relevant experience",
      type: "textarea",
      required: true,
      placeholder: "Skills or experience in STEM, robotics, or working with students…",
    },
    { name: "availability", label: "Availability", required: true, placeholder: "Hours per week, and which days" },
    { name: "interests", label: "Areas of interest", placeholder: "Programming, mechanical, electrical, business…" },
    { name: "message", label: "Anything else", type: "textarea", placeholder: "Anything you'd like us to know" },
  ],
};

function schemaFor(fields: Field[]) {
  const shape: Record<string, z.ZodType> = {};
  for (const f of fields) {
    if (f.type === "email") shape[f.name] = z.email("Please enter a valid email address");
    else if (f.required) shape[f.name] = z.string().trim().min(1, `${f.label} is required`);
    else shape[f.name] = z.string().optional();
  }
  return z.object(shape);
}

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ variant }: { variant: "contact" | "mentor" }) {
  const fields = FIELDS[variant];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const parsed = schemaFor(fields).safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] ??= issue.message;
      setErrors(next);
      const first = fields.find((f) => next[f.name]);
      if (first) (form.elements.namedItem(first.name) as HTMLElement | null)?.focus();
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(variant === "mentor" ? { ...data, subject: "Mentor Application" } : data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-2 gap-x-8 gap-y-10">
      {fields.map((f) => {
        const id = `${variant}-${f.name}`;
        const error = errors[f.name];
        const common = {
          id,
          name: f.name,
          placeholder: f.placeholder,
          autoComplete: f.autoComplete,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
          className:
            "peer block w-full border-b border-bone/20 bg-transparent py-3 text-lg text-bone placeholder:text-bone/30 focus:outline-none",
        };
        return (
          <div key={f.name} className={cn("group relative", f.half ? "col-span-2 md:col-span-1" : "col-span-2")}>
            <label
              htmlFor={id}
              className="kicker block text-stone transition-colors duration-500 group-focus-within:text-bone"
            >
              {f.label}
              {f.required && <span className="text-red"> *</span>}
            </label>
            {f.type === "textarea" ? (
              <textarea {...common} rows={4} className={cn(common.className, "resize-none")} />
            ) : (
              <input {...common} type={f.type ?? "text"} />
            )}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-red transition-transform duration-700 ease-[var(--ease-expo)] peer-focus:scale-x-100"
            />
            {error && (
              <p id={`${id}-error`} className="kicker absolute -bottom-6 left-0 text-red normal-case tracking-normal">
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="col-span-2 mt-4 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex items-center gap-2 rounded-full bg-red px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-red-deep disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : variant === "mentor" ? "Submit application" : "Send message"}
          <Send aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </button>
        <p className="text-sm text-stone">We reply within a few school days.</p>
      </div>

      <div aria-live="polite" className="col-span-2">
        <AnimatePresence mode="wait">
          {status === "success" && (
            <m.p
              key="ok"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: ease.outExpo }}
              className="type-display border-l border-red pl-5 text-2xl"
            >
              Thank you. {variant === "mentor" ? "Your application" : "Your message"} is on its way.
            </m.p>
          )}
          {status === "error" && (
            <m.p
              key="err"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="border-l border-red pl-5 text-bone/80"
            >
              Something went wrong. Please try again.
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
