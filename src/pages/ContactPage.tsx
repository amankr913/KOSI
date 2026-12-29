import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from "lucide-react";
import { logEvent } from "firebase/analytics";
import { analytics } from "@/lib/firebase";
import { useSiteShell } from "@/components/SiteShell";
import { BackButton } from "@/components/BackButton";
import { useSeo } from "@/lib/seo";
import { getContactSeo } from "@/lib/seoData";
import { MithilaDivider } from "@/components/MithilaDivider";
import { getWebpSrc, getWebpSrcSet } from "@/lib/utils";

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || "amankumar04015@gmail.com";

export function ContactPage() {
  const { openFindNearYou } = useSiteShell();
  useSeo(getContactSeo());
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Retail & Stockist Inquiry");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMessage,
          _subject: `[POKHAR Contact] ${topic} — ${trimmedName}`,
          _replyto: trimmedEmail,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok && (data?.success === true || data?.success === "true");

      if (!isSuccess) {
        const msg = typeof data?.message === "string" ? data.message : "";
        if (/activat/i.test(msg)) {
          throw new Error(
            "This contact form is awaiting one-time activation by the site owner. Please email us directly below for now."
          );
        }
        throw new Error(msg || "Failed to send message. Please try again.");
      }

      if (analytics) {
        logEvent(analytics, "contact_form_submit", { topic });
      }
      setSubmitted(true);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("The request timed out. Please check your connection and try again.");
      } else {
        const errorMessage =
          err instanceof Error && err.message
            ? err.message
            : "Could not send your message right now. Please try again or email us directly.";
        setError(errorMessage);
      }
    } finally {
      window.clearTimeout(timeoutId);
      setIsSubmitting(false);
    }
  };

  const mailtoFallbackHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `[POKHAR Contact] ${topic}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
  )}`;

  return (
    <div className="pt-[64px] lg:pt-[72px] flex-1 flex flex-col justify-between">
      <section className="paper-grain py-12 sm:py-16 flex-1 flex items-center">
        <div className="mx-auto w-full max-w-[1160px] px-4 sm:px-8 lg:px-10">
          <div className="mb-6">
            <BackButton fallbackTo="/" label="Back to Home" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[0.74rem] font-semibold uppercase tracking-[0.24em] text-[#6E1414] mb-3">
                <span className="h-px w-8 bg-[#6E1414]/45" />
                <span>Contact POKHAR</span>
              </div>
              <h1 className="font-serif text-[2.25rem] sm:text-[2.75rem] lg:text-[3rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#6E1414]">
                Get in Touch
              </h1>
              <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#1E1B18]/80">
                Questions about our roasted makhana, wholesale orders, or carrying POKHAR on your
                store shelves? Write to us directly.
              </p>

              <div className="mt-8 space-y-5 border-t border-[#1E1B18]/12 pt-6 text-[0.92rem]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#6E1414] mt-1 shrink-0" />
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                      Email
                    </p>
                    <a
                      href="mailto:hello@pokharsnacks.com"
                      className="font-medium text-[#1E1B18] hover:text-[#6E1414]"
                    >
                      hello@pokharsnacks.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#6E1414] mt-1 shrink-0" />
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#5A5147]">
                      Origin & Retail
                    </p>
                    <p className="text-[#1E1B18]">Mithila Bihar & Jharkhand, India</p>
                    <button
                      type="button"
                      onClick={openFindNearYou}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#6E1414] underline underline-offset-4 cursor-pointer"
                    >
                      View Stockist Cities →
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8 hidden lg:flex items-center gap-4 rounded-xl border border-[#6E1414]/15 bg-[#FAF5EC] p-4">
                <img
                  src={getWebpSrc("/images/mithila2/woman-pot.webp")}
                  srcSet={getWebpSrcSet("/images/mithila2/woman-pot.webp")}
                  sizes="72px"
                  width={900}
                  height={1200}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  decoding="async"
                  className="w-16 h-20 object-contain shrink-0"
                />
                <div>
                  <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#6E1414]">
                    Wholesale & Gifting
                  </p>
                  <p className="mt-1 text-xs leading-[1.55] text-[#5A5147]">
                    Stocking gourmet shelves or planning festive hampers? We ship 145 g jars across
                    India.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] p-6 sm:p-10 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.16)]">
              {submitted ? (
                <div role="status" className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-[#3D5236] mx-auto" />
                  <h2 className="font-serif text-[1.75rem] font-bold text-[#6E1414]">
                    Thank you, {name}.
                  </h2>
                  <p className="text-[0.95rem] text-[#5A5147] max-w-md mx-auto">
                    We have received your message regarding{" "}
                    <span className="font-semibold text-[#1E1B18]">{topic}</span> and will reply to{" "}
                    <span className="font-semibold text-[#1E1B18]">{email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage("");
                    }}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-[#6E1414] px-6 py-2.5 text-sm font-medium text-[#F4ECE0] hover:bg-[#831A1A] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147] mb-2"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                    >
                      <option>Retail & Stockist Inquiry</option>
                      <option>Corporate & Event Gifting</option>
                      <option>Product & Nutrition Question</option>
                      <option>General Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#5A5147] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how we can help..."
                      className="w-full rounded-lg border border-[#1E1B18]/20 bg-[#F4ECE0] px-4 py-3 text-sm text-[#1E1B18] focus:border-[#6E1414] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-[#6E1414]/30 bg-[#6E1414]/8 px-4 py-3 text-sm text-[#6E1414]"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                      <div>
                        <p>{error}</p>
                        <a
                          href={mailtoFallbackHref}
                          className="mt-1 inline-block font-semibold underline underline-offset-4"
                        >
                          Open in your email app →
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#6E1414] px-7 py-3.5 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <MithilaDivider variant="footer" />
    </div>
  );
}
