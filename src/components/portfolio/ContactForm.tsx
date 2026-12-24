import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Github, Linkedin, Mail, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { profile } from "@/data/portfolio";
import {
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";

import { Section } from "./Section";

const empty: Record<ContactField, string> = { name: "", email: "", subject: "", message: "" };

type Status = "idle" | "sending" | "sent";

function FieldError({ id, message }: { id: string; message: string | undefined }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm text-destructive">
      {message}
    </p>
  );
}

const inputClass =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:border-destructive";

export function ContactSection() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [trap, setTrap] = useState("");

  function update(field: ContactField, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setServerError(null);

    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    // Bots fill the hidden field; real visitors never see it.
    if (trap !== "") {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    const outcome = await submitContact(result.data);
    if (outcome.ok) {
      setValues(empty);
      setStatus("sent");
    } else {
      setServerError(outcome.error);
      setStatus("idle");
    }
  }

  return (
    <Section
      id="contact"
      title="Contact"
      intro="Send a message about an internship, a project or anything else. I read every one."
    >
      <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-4">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 rounded-xl py-2 hover:text-primary"
            >
              <Mail className="size-5" /> {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl py-2 hover:text-primary"
            >
              <Github className="size-5" /> GitHub profile
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-xl py-2 hover:text-primary"
            >
              <Linkedin className="size-5" /> LinkedIn profile
            </a>
          </li>
        </ul>

        <div>
          <AnimatePresence mode="wait" initial={false}>
            {status === "sent" ? (
              <motion.div
                key="sent"
                role="status"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-3xl border border-border bg-card p-8"
              >
                <CheckCircle2 className="size-8 text-primary" />
                <h3 className="font-display mt-4 text-2xl font-semibold">Message sent</h3>
                <p className="mt-2 text-muted-foreground">
                  Thanks for reaching out. Your message has been saved.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={(event) => void onSubmit(event)}
                noValidate
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">
                      Name
                    </label>
                    <input
                      id="c-name"
                      name="name"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => update("name", e.target.value)}
                      aria-invalid={errors.name ? true : undefined}
                      aria-describedby={errors.name ? "c-name-error" : undefined}
                      maxLength={100}
                      className={inputClass}
                    />
                    <FieldError id="c-name-error" message={errors.name} />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">
                      Email
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => update("email", e.target.value)}
                      aria-invalid={errors.email ? true : undefined}
                      aria-describedby={errors.email ? "c-email-error" : undefined}
                      maxLength={254}
                      className={inputClass}
                    />
                    <FieldError id="c-email-error" message={errors.email} />
                  </div>
                </div>
                <div>
                  <label htmlFor="c-subject" className="mb-1.5 block text-sm font-medium">
                    Subject
                  </label>
                  <input
                    id="c-subject"
                    name="subject"
                    value={values.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    aria-invalid={errors.subject ? true : undefined}
                    aria-describedby={errors.subject ? "c-subject-error" : undefined}
                    maxLength={160}
                    className={inputClass}
                  />
                  <FieldError id="c-subject-error" message={errors.subject} />
                </div>
                <div>
                  <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={(e) => update("message", e.target.value)}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={errors.message ? "c-message-error" : undefined}
                    maxLength={4000}
                    className={inputClass}
                  />
                  <FieldError id="c-message-error" message={errors.message} />
                </div>

                <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="c-website">Leave this field empty</label>
                  <input
                    id="c-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={trap}
                    onChange={(e) => setTrap(e.target.value)}
                  />
                </div>

                {serverError ? (
                  <p role="alert" className="rounded-xl border border-destructive/40 p-3 text-sm text-destructive">
                    {serverError}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  <Send className="size-4" />
                  {status === "sending" ? "Sending..." : "Send message"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
