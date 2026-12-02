"use client";

import { useActionState, useState, type FormEvent } from "react";
import { sendContact } from "@/app/actions/contact";
import { contactSchema, toFieldErrors, type ContactState, type FieldErrors } from "@/lib/contact-schema";
import { buttonClass } from "./button";

const initialState: ContactState = { status: "idle" };

const inputClass =
  "mt-2 block w-full rounded-lg border bg-white px-4 py-3 text-zinc-950 placeholder:text-zinc-400 transition-colors focus:outline-2 focus:outline-offset-1 focus:outline-accent dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500";
const okBorder = "border-zinc-300 dark:border-zinc-700";
const errBorder = "border-red-600 dark:border-red-400";

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initialState);
  const [clientErrors, setClientErrors] = useState<FieldErrors>({});

  // Client-side check first; the server action re-validates with the same schema.
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    const data = new FormData(e.currentTarget);
    const result = contactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });
    if (!result.success) {
      e.preventDefault();
      const errors = toFieldErrors(result.error);
      setClientErrors(errors);
      const first = Object.keys(errors)[0];
      if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else {
      setClientErrors({});
    }
  }

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-zinc-200 p-8 dark:border-zinc-800">
        <p className="text-lg font-medium text-zinc-950 dark:text-zinc-50">Thanks, your message is on its way.</p>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">I&apos;ll get back to you as soon as I can.</p>
      </div>
    );
  }

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: FieldErrors = { ...serverErrors, ...clientErrors };
  const fields = state.status === "error" ? state.fields : undefined;

  const field = (name: keyof FieldErrors) => ({
    id: name,
    name,
    defaultValue: fields?.[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: `${inputClass} ${errors[name] ? errBorder : okBorder}`,
  });

  const errorText = (name: keyof FieldErrors) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-2 text-sm text-red-700 dark:text-red-400">
        {errors[name]}
      </p>
    );

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Name
          </label>
          <input type="text" autoComplete="name" required maxLength={100} {...field("name")} />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="email" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Email
          </label>
          <input type="email" autoComplete="email" required maxLength={200} {...field("email")} />
          {errorText("email")}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
          Message
        </label>
        <textarea rows={6} required maxLength={5000} {...field("message")} />
        {errorText("message")}
      </div>

      {/* Honeypot: hidden from people and screen readers; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={pending} className={buttonClass("primary")}>
          {pending ? "Sending…" : "Send message"}
        </button>
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {state.status === "error" && Object.keys(clientErrors).length === 0 ? state.message : null}
        </p>
      </div>
    </form>
  );
}
