"use client";

import { portfolio } from "@/data/portfolio";
import emailjs from "@emailjs/browser";
import { useState } from "react";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (sending) return;

    const form = event.currentTarget;
    const serviceId =
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId =
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey =
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus("Email service configuration is missing.");
      return;
    }

    setSending(true);
    setStatus("");

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        form,
        { publicKey }
      );

      setStatus("Message sent successfully! Thank you for reaching out and I'll get back to you soon.");
      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("Message could not be sent. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section
      id="contact"
      className="scroll-mt-24 border-t border-[#deded7] py-16 md:py-20"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ad4f37] sm:text-sm">
        {portfolio.contact.label}
      </p>

      <div className="mt-5 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
        <div>
          <h2 className="max-w-xl text-3xl font-semibold leading-tight tracking-[-0.035em] text-[#20231f] md:text-4xl">
            {portfolio.contact.title}
          </h2>

          <p className="mt-3 max-w-xl leading-7 text-[#656962]">
            {portfolio.contact.description}
          </p>

          <p className="mt-6 text-sm leading-6 text-[#656962]">
            Have a project, internship opportunity, or question?
            Send me a message using this form.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label
              htmlFor="user_name"
              className="mb-2 block text-sm font-medium text-[#20231f]"
            >
              Your name
            </label>
            <input
              id="user_name"
              name="user_name"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              placeholder="Enter your name"
              className="w-full border border-[#c9cac3] rounded-lg bg-transparent px-4 py-3 text-[#20231f] outline-none transition placeholder:text-[#858980] focus:border-[#ad4f37]"
            />
          </div>

          <div>
            <label
              htmlFor="user_email"
              className="mb-2 block text-sm font-medium text-[#20231f]"
            >
              Your email
            </label>
            <input
              id="user_email"
              name="user_email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              placeholder="you@example.com"
              className="w-full border border-[#c9cac3] rounded-lg bg-transparent px-4 py-3 text-[#20231f] outline-none transition placeholder:text-[#858980] focus:border-[#ad4f37]"
            />
          </div>

          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-[#20231f]"
            >
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              maxLength={150}
              placeholder="What would you like to discuss?"
              className="w-full border border-[#c9cac3] rounded-lg bg-transparent px-4 py-3 text-[#20231f] outline-none transition placeholder:text-[#858980] focus:border-[#ad4f37]"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-[#20231f]"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              maxLength={5000}
              placeholder="Write your message..."
              className="w-full resize-y border border-[#c9cac3] rounded-lg bg-transparent px-4 py-3 text-[#20231f] outline-none transition placeholder:text-[#858980] focus:border-[#ad4f37]"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex w-full items-center justify-center bg-[#ad4f37] rounded-lg px-5 py-3 text-sm font-medium text-white transition hover:bg-[#8f3e2b] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p
              role="status"
              aria-live="polite"
              className="text-sm text-[#555a54]"
            >
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}