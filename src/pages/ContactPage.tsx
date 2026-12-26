import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { useSiteShell } from "@/components/SiteShell";
import { MithilaDivider } from "@/components/MithilaDivider";

export function ContactPage() {
  const { openFindNearYou } = useSiteShell();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Retail & Stockist Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="pt-[68px] sm:pt-[72px]">
      <section className="paper-grain py-14 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[0.74rem] font-semibold uppercase tracking-[0.24em] text-[#6E1414] mb-3">
                <span className="h-px w-8 bg-[#6E1414]/45" />
                <span>Contact POKHAR</span>
              </div>
              <h1 className="font-serif text-[2.3rem] sm:text-[3rem] font-bold tracking-[-0.02em] leading-[1.08] text-[#6E1414]">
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
                    <p className="text-[#1E1B18]">Bihar, India</p>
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
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#6E1414]/15 bg-[#FAF5EC] p-6 sm:p-10 shadow-[0_14px_34px_-18px_rgba(30,27,24,0.16)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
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

                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#6E1414] px-7 py-3.5 text-sm font-semibold text-[#F4ECE0] hover:bg-[#831A1A] transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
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
