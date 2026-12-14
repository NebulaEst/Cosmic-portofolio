"use client";

import { useState } from "react";
import { ArrowUpRight, AtSign, Camera, CheckCircle2, Link2, Loader2, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { submitContactMessage } from "@/lib/portfolio";
import MotionReveal from "@/components/MotionReveal";
import TiltCard from "@/components/three/TiltCard";

export default function ContactView({ portfolio }) {
  const { lang, t } = useLanguage();
  const profile = portfolio?.profile || {};

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // honeypot field
  });
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [status, setStatus] = useState(null);

  const channels = [
    {
      label: "GITHUB",
      value: "github.com/NebulaEst",
      href: profile.github_url || "https://github.com/NebulaEst/",
      icon: "arrow",
    },
    {
      label: "LINKEDIN",
      value: "linkedin.com/in/rafly-alrazaq",
      href: profile.linkedin_url || "https://www.linkedin.com/in/rafly-alrazaq-518905369",
      icon: "link",
    },
    {
      label: "EMAIL",
      value: profile.email || "raflyalrazaq@gmail.com",
      href: `mailto:${profile.email || "raflyalrazaq@gmail.com"}`,
      icon: "email",
    },
    {
      label: "INSTAGRAM",
      value: "@raflyalrazaq_",
      href: profile.instagram_url || "https://instagram.com/raflyalrazaq_",
      icon: "ig",
    },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatus(null);

    try {
      const res = await submitContactMessage({
        ...form,
        locale: lang,
      });

      setStatus({
        type: "success",
        message: res.message,
      });
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      if (err.errors) {
        setFieldErrors(err.errors);
      }
      setStatus({
        type: "error",
        message: err.message || t.send_error,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="relative min-h-screen pt-28 md:pt-36 pb-section px-gutter-md md:px-gutter-xl max-w-7xl mx-auto w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Left Column: Headline & Direct Channels */}
        <MotionReveal className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-amethyst">{t.contact_eyebrow}</span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-comet text-balance">
              {t.contact_title}
            </h1>
            <p className="font-body text-body-lg text-nebula text-pretty">{t.contact_sub}</p>
          </div>

          <div className="flex flex-col gap-gutter-md pt-gutter-sm">
            {channels.map((ch) => (
              <TiltCard key={ch.label} className="rounded-lg">
                <a
                  href={ch.href}
                  target={ch.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={ch.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  className="rounded-lg bg-eclipse/45 border border-cosmos/30 p-gutter-md flex items-center justify-between gap-gutter-md hover:border-amethyst/60 transition-colors backdrop-blur-md"
                >
                  <div className="flex flex-col min-w-0">
                    <span className="font-label text-label-sm text-amethyst">{ch.label}</span>
                    <span className="font-title text-title-lg text-comet truncate">{ch.value}</span>
                  </div>
                  {ch.icon === "arrow" && <ArrowUpRight className="w-5 h-5 text-amethyst shrink-0" aria-hidden="true" />}
                  {ch.icon === "link" && <Link2 className="w-5 h-5 text-nebula shrink-0" aria-hidden="true" />}
                  {ch.icon === "email" && <AtSign className="w-5 h-5 text-nebula shrink-0" aria-hidden="true" />}
                  {ch.icon === "ig" && <Camera className="w-5 h-5 text-nebula shrink-0" aria-hidden="true" />}
                </a>
              </TiltCard>
            ))}
          </div>
        </MotionReveal>

        {/* Right Column: Contact Form */}
        <MotionReveal delay={0.08} className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-surface-container-low/80 border border-cosmos/30 p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg backdrop-blur-md"
          >
            {/* Honeypot hidden field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-nebula">{t.lbl_name}</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={t.ph_name}
                  className="w-full rounded-DEFAULT bg-abyss/80 border border-cosmos/40 px-gutter-md py-3 text-body-md text-comet placeholder:text-nebula/50 focus:border-amethyst focus:ring-1 focus:ring-amethyst focus:outline-none"
                />
                {fieldErrors.name?.[0] && (
                  <span className="font-body text-body-sm text-error">{fieldErrors.name[0]}</span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-nebula">{t.lbl_email}</span>
                <input
                  type="email"
                  name="email"
                  required
                  inputMode="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder={t.ph_email}
                  className="w-full rounded-DEFAULT bg-abyss/80 border border-cosmos/40 px-gutter-md py-3 text-body-md text-comet placeholder:text-nebula/50 focus:border-amethyst focus:ring-1 focus:ring-amethyst focus:outline-none"
                />
                {fieldErrors.email?.[0] && (
                  <span className="font-body text-body-sm text-error">{fieldErrors.email[0]}</span>
                )}
              </label>
            </div>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-nebula">{t.lbl_subject}</span>
              <input
                type="text"
                name="subject"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder={t.ph_subject}
                className="w-full rounded-DEFAULT bg-abyss/80 border border-cosmos/40 px-gutter-md py-3 text-body-md text-comet placeholder:text-nebula/50 focus:border-amethyst focus:ring-1 focus:ring-amethyst focus:outline-none"
              />
              {fieldErrors.subject?.[0] && (
                <span className="font-body text-body-sm text-error">{fieldErrors.subject[0]}</span>
              )}
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-nebula">{t.lbl_message}</span>
              <textarea
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder={t.ph_message}
                className="w-full rounded-DEFAULT bg-abyss/80 border border-cosmos/40 px-gutter-md py-3 text-body-md text-comet placeholder:text-nebula/50 focus:border-amethyst focus:ring-1 focus:ring-amethyst focus:outline-none"
              />
              {fieldErrors.message?.[0] && (
                <span className="font-body text-body-sm text-error">{fieldErrors.message[0]}</span>
              )}
            </label>

            <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-xs">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-3.5 rounded-full bg-amethyst text-on-amethyst font-label text-label-lg transition-transform duration-state-change hover:scale-[1.02] disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-comet"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="w-4 h-4" aria-hidden="true" />
                )}
                <span>{submitting ? t.btn_sending : t.btn_send}</span>
              </button>

              <span className="font-label text-label-sm text-cosmos">
                {portfolio?.source === "laravel" ? t.api_badge_live : t.api_badge_fallback}
              </span>
            </div>

            {status && (
              <div
                role="status"
                className={`rounded-DEFAULT px-gutter-md py-3 border flex items-center gap-gutter-sm font-label text-label-md ${
                  status.type === "success"
                    ? "bg-eclipse/60 border-amethyst/60 text-comet"
                    : "bg-error/10 border-error/50 text-error"
                }`}
              >
                {status.type === "success" && (
                  <CheckCircle2 className="w-4 h-4 text-amethyst shrink-0" aria-hidden="true" />
                )}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </MotionReveal>
      </div>
    </main>
  );
}
