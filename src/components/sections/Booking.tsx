"use client";

import { useState, type FormEvent } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { siteConfig } from "@/config/site";
import { submitBooking, requestMasterPlanOnWhatsApp } from "@/lib/booking";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

export function Booking() {
  const { t } = useLanguage();
  const { form } = t.booking;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<{ text: string; error?: boolean } | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      setToast({ text: form.errorToast, error: true });
      return;
    }

    submitBooking({ name, phone, date, message });
    setToast({ text: form.successToast });
    setTimeout(() => setToast(null), 4000);
  }

  return (
    <section id="contact" className="bg-bg py-24 sm:py-28">
      <Container>
        <SectionHeading eyebrow={t.booking.eyebrow} title={t.booking.title} />
        <Reveal>
          <p className="mx-auto mt-4 max-w-xl text-center text-base text-muted sm:text-lg">
            {t.booking.sub}
          </p>
        </Reveal>

        <div className="mx-auto mt-12 max-w-2xl">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl bg-cream p-6 shadow-card sm:p-10"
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
                    className="w-full rounded-xl border border-brand-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-600"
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
                    className="w-full rounded-xl border border-brand-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-600"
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
                    className="w-full rounded-xl border border-brand-900/15 bg-white px-4 py-3 text-base text-ink focus:border-brand-600"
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
                    className="w-full resize-none rounded-xl border border-brand-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-600"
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
                    className={`mt-4 rounded-lg px-4 py-3 text-center text-sm font-medium ${
                      toast.error
                        ? "bg-red-50 text-red-700"
                        : "bg-brand-900/5 text-brand-900"
                    }`}
                  >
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
                  variant="whatsapp"
                >
                  <MessageCircle size={18} />
                  {t.booking.whatsappButton}
                </Button>
                <Button as="button" variant="ghost" onClick={requestMasterPlanOnWhatsApp}>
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
