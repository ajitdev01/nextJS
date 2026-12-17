"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Info } from "lucide-react";
import Button from "../common/Button";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validateForm(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please provide a valid email address.";
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = "Please enter a brief subject for your inquiry.";
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message =
      "Please share a brief message (at least 15 characters) so our concierge can assist you.";
  }

  return errors;
}

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedPayload, setSubmittedPayload] = useState(null);

  const handleChange = (field) => (event) => {
    const value = event.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedPayload(null);
      return;
    }

    setErrors({});
    setSubmittedPayload({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <div className="luxury-card p-6 sm:p-8 lg:p-10">
      <div className="border-b border-[#29292E] pb-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
          Direct Concierge
        </p>
        <h2 className="mt-2 font-serif text-2xl font-semibold text-[#F5F5F0] sm:text-3xl">
          Send an Inquiry
        </h2>
        <p className="mt-2 text-sm text-[#A1A1AA]">
          Questions regarding cohort admissions, private studio tours, or
          corporate sponsorships.
        </p>
      </div>

      {/* Frontend-only notice */}
      <div
        role="note"
        className="mt-6 flex items-start gap-3 rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/5 p-4 text-xs leading-relaxed text-[#A1A1AA]"
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
        <p>
          <strong className="font-semibold text-[#F5F5F0]">
            Frontend Preview Notice:
          </strong>{" "}
          This contact form validates your input locally and demonstrates
          submission feedback, but remains frontend-only until connected to a
          backend API endpoint.
        </p>
      </div>

      {submittedPayload && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-lg border border-[#D4AF37]/50 bg-[#D4AF37]/10 p-5"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#F5F5F0]">
                Inquiry Validated (Frontend Preview)
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA]">
                Thank you,{" "}
                <span className="font-medium text-[#F5F5F0]">
                  {submittedPayload.name}
                </span>
                . Your message regarding{" "}
                <span className="font-medium text-[#F5F5F0]">
                  &ldquo;{submittedPayload.subject}&rdquo;
                </span>{" "}
                from{" "}
                <span className="text-[#D4AF37]">{submittedPayload.email}</span>{" "}
                passed client-side validation. No network request was sent as
                this form is frontend-only until connected to an API.
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="luxury-label">
              Full Name <span className="text-[#D4AF37]">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange("name")}
              placeholder="Clara Lindholm"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              className={`luxury-input ${
                errors.name ? "border-rose-500/80 focus:border-rose-400" : ""
              }`}
            />
            {errors.name && (
              <p
                id="contact-name-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.name}</span>
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="luxury-label">
              Email Address <span className="text-[#D4AF37]">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange("email")}
              placeholder="clara@atelier.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              className={`luxury-input ${
                errors.email ? "border-rose-500/80 focus:border-rose-400" : ""
              }`}
            />
            {errors.email && (
              <p
                id="contact-email-error"
                className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.email}</span>
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="luxury-label">
            Subject <span className="text-[#D4AF37]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange("subject")}
            placeholder="Autumn Cohort Admissions / Private Studio Tour"
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "contact-subject-error" : undefined}
            className={`luxury-input ${
              errors.subject ? "border-rose-500/80 focus:border-rose-400" : ""
            }`}
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.subject}</span>
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-message" className="luxury-label">
            Message <span className="text-[#D4AF37]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange("message")}
            placeholder="Share your creative background, studio interest, or preferred dates for a visit..."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            className={`luxury-input resize-y ${
              errors.message ? "border-rose-500/80 focus:border-rose-400" : ""
            }`}
          />
          {errors.message && (
            <p
              id="contact-message-error"
              className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.message}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
          <p className="text-xs text-[#A1A1AA]">
            Frontend-only form validation &middot; No data transmitted to an API.
          </p>
          <Button type="submit" variant="primary" size="lg">
            Submit Inquiry
            <Send className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </div>
  );
}
