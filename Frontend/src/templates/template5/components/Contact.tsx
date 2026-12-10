import { useState, type ChangeEvent, type FormEvent } from "react";
import type { ContactFormValues } from "../types/portfolio";

interface ContactProps {
  email?: string;
  /** Called with the form values. If omitted, the form falls back to opening a mailto: link. */
  onSubmit?: (values: ContactFormValues) => void | Promise<void>;
}

const EMPTY: ContactFormValues = { name: "", email: "", message: "" };

export default function Contact({ email, onSubmit }: ContactProps) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  if (!email && !onSubmit) return null;

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!onSubmit) {
      const subject = encodeURIComponent(`Project inquiry from ${values.name}`);
      const body = encodeURIComponent(`${values.message}\n\nFrom: ${values.name} (${values.email})`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      setStatus("sending");
      await onSubmit(values);
      setValues(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className="contact-section section" id="contact">
      <div className="contact-container container">
        <h2 className="section-title">Ready To Build Your Website?</h2>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="name">
              <label htmlFor="name">Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                className="form-input"
                value={values.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="email">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                className="form-input"
                value={values.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="message">
            <label htmlFor="message">Message / Project Details</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={values.message}
              onChange={handleChange}
            />
          </div>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>
          {status === "sent" && <p role="status">Thanks! Your message was sent.</p>}
          {status === "error" && <p role="alert">Something went wrong. Please try again.</p>}
        </form>

        {email && (
          <p>
            Prefer email? Reach me directly at{" "}
            <span>
              <a href={`mailto:${email}`}>{email}</a>
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
