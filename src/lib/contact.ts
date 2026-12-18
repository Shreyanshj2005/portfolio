import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

// Limits mirror the database policy on public.contact_submissions.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Keep your name under 100 characters."),
  email: z
    .string()
    .trim()
    .max(254, "That email address is too long.")
    .pipe(z.email("Enter a valid email address.")),
  subject: z.string().trim().min(1, "Enter a subject.").max(160, "Keep the subject under 160 characters."),
  message: z
    .string()
    .trim()
    .min(1, "Write a message.")
    .max(4000, "Keep the message under 4000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;
export type ContactErrors = Partial<Record<ContactField, string>>;

export function validateContact(
  values: Record<ContactField, string>,
): { ok: true; data: ContactInput } | { ok: false; errors: ContactErrors } {
  const result = contactSchema.safeParse(values);
  if (result.success) return { ok: true, data: result.data };

  const errors: ContactErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (
      (field === "name" || field === "email" || field === "subject" || field === "message") &&
      errors[field] === undefined
    ) {
      errors[field] = issue.message;
    }
  }
  return { ok: false, errors };
}

export async function submitContact(
  data: ContactInput,
): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    const { error } = await supabase
      .from("contact_submissions")
      .insert({ id: crypto.randomUUID(), ...data });
    if (error) {
      console.error("Contact submission failed", error);
      return { ok: false, error: "Your message could not be sent. Please try again, or email me directly." };
    }
    return { ok: true };
  } catch (error) {
    console.error("Contact submission failed", error);
    return { ok: false, error: "Could not reach the server. Check your connection and try again." };
  }
}
