"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Phone, MessageCircle, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { submitBooking, requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Booking() {
  const { t } = useLanguage();
  const { form } = t.booking;
  const image = siteConfig.gallery[1] ?? siteConfig.gallery[0];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);
  const [success, setSuccess] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      setToast({ text: form.errorToast, error: true });
      setSuccess(false);
      return;
    }

    submitBooking({ name, phone, date, message });
    setToast({ text: form.successToast });
    setSuccess(true);
    setTimeout(() => setToast(null), 4000);
  }

  return (
    <section id="contact" className="scroll-mt-24 relative bg-bg pb-24 sm:pb-32">
      {/* Green image band behind the floating form card */}
      <div className="relative h-56 overflow-hidden bg-brand-900 sm:h-72">
        <Image
          src={image.src}
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-40"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-900/70 via-brand-900/85 to-brand-900" />
        <Container className="relative flex h-full flex-col items-center justify-center text-center">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-lime-400 sm:text-sm">
            {t.booking.eyebrow}
          </span>
          <h2 className="font-heading max-w-2xl text-3xl font-bold text-white sm:text-4xl">
            {t.booking.title}
          </h2>
        </Container>
      </div>

      <Container>
        <div className="mx-auto -mt-16 max-w-2xl sm:-mt-24">
          <Reveal>
            <p className="mb-10 text-center text-base text-muted sm:mb-12 sm:text-lg">
              {t.booking.sub}
            </p>

            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-white p-6 shadow-card-hover sm:p-10"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-ink">
                    {form.name}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={form.namePlaceholder}
                    autoComplete="name"
                    className="w-full rounded-xl border border-brand-900/15 bg-bg-soft px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-ink">
                    {form.phone}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={form.phonePlaceholder}
                    autoComplete="tel"
                    className="w-full rounded-xl border border-brand-900/15 bg-bg-soft px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="date" className="mb-1.5 block text-sm font-semibold text-ink">
                    {form.date}
                  </label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-brand-900/15 bg-bg-soft px-4 py-3 text-base text-ink transition-colors focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-ink">
                    {form.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={form.messagePlaceholder}
                    className="w-full resize-none rounded-xl border border-brand-900/15 bg-bg-soft px-4 py-3 text-base text-ink placeholder:text-muted/70 transition-colors focus:border-brand-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-600/20"
                  />
                </div>
              </div>

              <Button as="button" type="submit" variant="primary" className="mt-7 w-full">
                {form.submit}
              </Button>

              <AnimatePresence>
                {toast && (
                  <motion.p
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className={`mt-4 flex items-center justify-center gap-2 rounded-lg px-4 py-3 text-center text-sm font-medium ${
                      toast.error ? "bg-red-50 text-red-700" : "bg-brand-900/5 text-brand-900"
                    }`}
                  >
                    {success && !toast.error && (
                      <motion.span
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      >
                        <CheckCircle2 size={18} className="text-brand-700" />
                      </motion.span>
                    )}
                    {toast.text}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col items-center gap-4">
              <span className="text-sm font-medium text-muted">{t.booking.orCall}</span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Button as="a" href={`tel:${siteConfig.phones[0]}`} variant="secondary">
                  <Phone size={18} />
                  {t.booking.callButton}
                </Button>
                <Button
                  as="a"
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                >
                  <MessageCircle size={18} />
                  {t.booking.whatsappButton}
                </Button>
                <Button as="button" variant="secondary" onClick={requestMasterPlanOnWhatsApp}>
                  {t.booking.requestPlanButton}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
