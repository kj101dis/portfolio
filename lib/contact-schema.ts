import { z } from "zod";

// Shared by the client form and the server action, so both validate identically.
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { error: "Please enter your name." })
    .max(100, { error: "Name is too long." })
    .regex(/^[^\r\n]*$/, { error: "Name can't contain line breaks." }),
  email: z.email({ error: "Please enter a valid email address." }).max(200),
  message: z
    .string()
    .trim()
    .min(10, { error: "Message should be at least 10 characters." })
    .max(5000, { error: "Message is too long (max 5000 characters)." }),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type FieldErrors = Partial<Record<ContactField, string>>;

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; fields?: Partial<ContactInput> };

export function toFieldErrors(error: z.ZodError<ContactInput>): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as ContactField;
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
