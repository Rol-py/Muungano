import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiCheckCircle,
  FiAlertCircle,
  FiSend,
} from 'react-icons/fi';
import PageWrapper from '../components/common/PageWrapper.jsx';
import Container from '../components/common/Container.jsx';
import SectionTitle from '../components/common/SectionTitle.jsx';
import RevealOnScroll from '../components/common/RevealOnScroll.jsx';
import { siteConfig } from '../config/site.config.js';

const initialForm = { name: '', email: '', subject: '', message: '' };

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Tafadhali jaza jina lako.';
  if (!form.email.trim()) errors.email = 'Tafadhali jaza barua pepe yako.';
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Barua pepe si sahihi.';
  if (!form.message.trim() || form.message.trim().length < 10) {
    errors.message = 'Ujumbe unapaswa kuwa na angalau maneno machache.';
  }
  return errors;
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setStatus('submitting');
    // NOTE: no backend is wired up yet — this simulates a network call so
    // the success/error UI states are real and testable. Replace this
    // block with an actual fetch()/API call when a backend is available.
    setTimeout(() => {
      const simulatedSuccess = true;
      if (simulatedSuccess) {
        setStatus('success');
        setForm(initialForm);
      } else {
        setStatus('error');
      }
    }, 900);
  }

  return (
    <PageWrapper>
      <section className="section-y bg-ivory pt-32">
        <Container className="max-w-3xl text-center">
          <SectionTitle
            eyebrow="Wasiliana Nasi"
            title="Tungependa Kusikia Kutoka Kwako"
            subtitle="Maswali, mapendekezo, au maudhui ya kihistoria unayotaka kushirikisha — tuma ujumbe wako hapa chini."
            align="center"
            className="mx-auto"
          />
        </Container>
      </section>

      <section className="section-y bg-surface pt-0">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <RevealOnScroll className="space-y-5">
            <div className="flex items-start gap-3 rounded-lg border border-ink/5 bg-ivory p-5">
              <FiMail className="mt-0.5 shrink-0 text-zanzibar" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                  Barua Pepe
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {siteConfig.contact.email}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-ink/5 bg-ivory p-5">
              <FiPhone className="mt-0.5 shrink-0 text-zanzibar" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                  Simu
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {siteConfig.contact.phone}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-ink/5 bg-ivory p-5">
              <FiMapPin className="mt-0.5 shrink-0 text-zanzibar" aria-hidden="true" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted">
                  Anwani
                </p>
                <p className="mt-1 text-sm font-medium text-ink">
                  {siteConfig.contact.address}
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-3 rounded-lg border border-success/30 bg-success/5 p-10 text-center"
                >
                  <FiCheckCircle size={32} className="text-success" />
                  <p className="font-display text-lg font-semibold text-ink">
                    Ujumbe Wako Umetumwa!
                  </p>
                  <p className="text-sm text-ink/60">
                    Asante kwa kuwasiliana nasi. Tutakujibu haraka iwezekanavyo.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 font-mono text-xs uppercase tracking-wide text-zanzibar hover:underline"
                  >
                    Tuma Ujumbe Mwingine
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  {status === 'error' && (
                    <div className="flex items-start gap-2 rounded-lg border border-error/30 bg-error/5 p-4 text-sm text-error">
                      <FiAlertCircle className="mt-0.5 shrink-0" size={16} />
                      Samahani, ujumbe haukutumwa. Tafadhali jaribu tena.
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-semibold text-ink/70"
                      >
                        Jina *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none ${
                          errors.name
                            ? 'border-error'
                            : 'border-ink/10 focus:border-zanzibar'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1 text-xs text-error">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-ink/70"
                      >
                        Barua Pepe *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className={`w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none ${
                          errors.email
                            ? 'border-error'
                            : 'border-ink/10 focus:border-zanzibar'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1 text-xs text-error">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-semibold text-ink/70"
                    >
                      Somo (hiari)
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className="w-full rounded-lg border border-ink/10 px-4 py-2.5 text-sm focus:border-zanzibar focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-semibold text-ink/70"
                    >
                      Ujumbe *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`w-full rounded-lg border px-4 py-2.5 text-sm focus:outline-none ${
                        errors.message
                          ? 'border-error'
                          : 'border-ink/10 focus:border-zanzibar'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1 text-xs text-error">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-pill bg-union px-6 py-3 font-body text-sm font-semibold text-white transition-colors hover:bg-union-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiSend size={15} />
                    {status === 'submitting' ? 'Inatuma...' : 'Tuma Ujumbe'}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </RevealOnScroll>
        </Container>
      </section>
    </PageWrapper>
  );
}
