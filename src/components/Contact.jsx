import { useEffect, useMemo, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Mail } from 'lucide-react'
import toast from 'react-hot-toast'
import { social, socialCopyValues } from '../constants/data'
import { BrandGithub, BrandLinkedin } from './BrandIcons'
import emailjs from '@emailjs/browser'
import { ParallaxSection } from './ParallaxSection'
import { useI18n } from '../hooks/useI18n'

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const COPY_POPOVER_MS = 2000

export function Contact() {
  const { t } = useI18n()
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [copyFeedback, setCopyFeedback] = useState(null)
  const copyHideTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (copyHideTimerRef.current) clearTimeout(copyHideTimerRef.current)
    }
  }, [])

  const errors = useMemo(() => {
    const next = {}
    if (touched.name && !values.name.trim()) next.name = t('contact.errors.name')
    if (touched.email && !values.email.trim()) next.email = t('contact.errors.emailRequired')
    else if (touched.email && values.email.trim() && !emailRegex.test(values.email.trim())) {
      next.email = t('contact.errors.emailInvalid')
    }
    if (touched.message && values.message.trim().length < 8) {
      next.message = t('contact.errors.message')
    }
    return next
  }, [t, touched, values])

  const isValid =
    values.name.trim() &&
    emailRegex.test(values.email.trim()) &&
    values.message.trim().length >= 8

  async function handleSubmit(e) {
    e.preventDefault()
    setTouched({ name: true, email: true, message: true })
    if (!emailRegex.test(values.email.trim()) || values.message.trim().length < 8 || !values.name.trim()) return

    setIsSubmitting(true)
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: values.name,
          email: values.email,
          message: values.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      setSubmitted(true)
      toast.success(t('toast.sent') || 'Message sent successfully!')
      setValues({ name: '', email: '', message: '' })
      setTouched({})
    } catch (error) {
      console.error('EmailJS Error:', error)
      toast.error(t('toast.sendFailed') || 'Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  async function copyText(rowId, value) {
    try {
      await navigator.clipboard.writeText(value)
      setCopyFeedback({ id: rowId, type: 'success' })
    } catch {
      setCopyFeedback({ id: rowId, type: 'error' })
    }
    if (copyHideTimerRef.current) clearTimeout(copyHideTimerRef.current)
    copyHideTimerRef.current = setTimeout(() => setCopyFeedback(null), COPY_POPOVER_MS)
  }

  const rows = [
    {
      id: 'email',
      icon: Mail,
      label: t('contact.emailLabel'),
      display: socialCopyValues.email,
      copyValue: socialCopyValues.email,
      href: social.email,
    },
    {
      id: 'linkedin',
      icon: BrandLinkedin,
      label: t('contact.linkedin'),
      display: socialCopyValues.linkedin.replace(/^https:\/\//, ''),
      copyValue: socialCopyValues.linkedin,
      href: social.linkedin,
    },
    {
      id: 'github',
      icon: BrandGithub,
      label: t('contact.github'),
      display: socialCopyValues.github,
      copyValue: socialCopyValues.github,
      href: social.github,
    },
  ]

  return (
    <ParallaxSection id="contact" className="scroll-mt-24 py-24 pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="mb-12 text-center text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: 'var(--color-text)' }}
        >
          {t('contact.title')}
        </motion.h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col gap-6 rounded-2xl border p-6 backdrop-blur-md sm:p-8"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface)',
            }}
            noValidate
          >
            <div>
              <label htmlFor="contact-name" className="mb-2 block text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {t('contact.name')}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                onBlur={() => setTouched((s) => ({ ...s, name: true }))}
                className="w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2"
                style={{
                  borderColor: 'var(--color-border-strong)',
                  backgroundColor: 'var(--color-input-bg)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-text-accent)',
                }}
              />
              {errors.name ? (
                <p className="mt-2 text-sm" style={{ color: 'var(--color-danger)' }}>
                  {errors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-email" className="mb-2 block text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {t('contact.email')}
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                onBlur={() => setTouched((s) => ({ ...s, email: true }))}
                className="w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2"
                style={{
                  borderColor: 'var(--color-border-strong)',
                  backgroundColor: 'var(--color-input-bg)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-text-accent)',
                }}
              />
              {errors.email ? (
                <p className="mt-2 text-sm" style={{ color: 'var(--color-danger)' }}>
                  {errors.email}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="contact-message" className="mb-2 block text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
                {t('contact.message')}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                onBlur={() => setTouched((s) => ({ ...s, message: true }))}
                className="w-full resize-y rounded-xl border px-4 py-3 outline-none transition focus:ring-2"
                style={{
                  borderColor: 'var(--color-border-strong)',
                  backgroundColor: 'var(--color-input-bg)',
                  color: 'var(--color-text)',
                  outlineColor: 'var(--color-text-accent)',
                }}
              />
              {errors.message ? (
                <p className="mt-2 text-sm" style={{ color: 'var(--color-danger)' }}>
                  {errors.message}
                </p>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="mt-2 inline-flex justify-center rounded-xl px-6 py-3 text-sm font-semibold shadow-lg transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-45"
              style={{
                backgroundColor: 'var(--color-button-primary)',
                color: 'var(--color-button-primary-text)',
                outlineColor: 'var(--color-text-accent)',
              }}
              aria-label={t('contact.send')}
            >
              {isSubmitting ? (t('contact.sending') || 'Sending...') : t('contact.send')}
            </button>
            {submitted ? (
              <p className="text-sm" style={{ color: 'var(--color-success)' }} role="status">
                {t('contact.thanks')}
              </p>
            ) : null}
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="flex flex-col gap-6 overflow-visible rounded-2xl border p-6 backdrop-blur-md sm:p-8"
            style={{
              borderColor: 'var(--color-border)',
              backgroundColor: 'var(--color-surface-elevated)',
            }}
          >
            <div>
              <h3 className="text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
                {t('contact.connect')}
              </h3>
              {/* <p className="mt-2 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                {t('contact.preferEmail')}{' '}
                <a
                  href={social.email}
                  className="underline decoration-2 underline-offset-4 transition hover:opacity-90"
                  style={{ color: 'var(--color-text-accent)' }}
                >
                  {siteMeta.email}
                </a>
                .
              </p> */}
            </div>
            <ul className="flex flex-col gap-3" aria-label="Social links">
              {rows.map((row) => {
                const Icon = row.icon
                return (
                  <li
                    key={row.id}
                    className="relative flex items-center gap-3 overflow-visible rounded-xl border px-3 py-3"
                    style={{ borderColor: 'var(--color-border)', backgroundColor: 'var(--color-surface)' }}
                  >
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-w-0 flex-1 items-center gap-3 transition hover:opacity-90"
                      style={{ color: 'var(--color-text)' }}
                      aria-label={`${row.label}: ${row.display}`}
                    >
                      <Icon className="h-6 w-6 shrink-0" aria-hidden />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-medium uppercase tracking-wide" style={{ color: 'var(--color-text-muted)' }}>
                          {row.label}
                        </div>
                        <div className="truncate text-sm">{row.display}</div>
                      </div>
                    </a>
                    <div className="relative shrink-0">
                      <button
                        type="button"
                        onClick={() => copyText(row.id, row.copyValue)}
                        className="inline-flex items-center justify-center rounded-lg border p-2 transition hover:opacity-90"
                        style={{ borderColor: 'var(--color-border)', color: 'var(--color-text)' }}
                        aria-label={`${t('contact.copyLink')}: ${row.label}`}
                        aria-describedby={copyFeedback?.id === row.id ? `copy-popover-${row.id}` : undefined}
                      >
                        <Copy className="h-5 w-5" aria-hidden />
                      </button>
                      {copyFeedback?.id === row.id ? (
                        <div
                          id={`copy-popover-${row.id}`}
                          role="status"
                          className="absolute left-full top-1/2 z-20 ml-2 -translate-y-1/2 whitespace-nowrap rounded-md border px-2.5 py-1.5 text-xs font-medium shadow-lg"
                          style={{
                            borderColor: 'var(--color-border)',
                            backgroundColor: 'var(--color-surface-elevated)',
                            color:
                              copyFeedback.type === 'success'
                                ? 'var(--color-success)'
                                : 'var(--color-danger)',
                          }}
                        >
                          {copyFeedback.type === 'success' ? t('toast.copied') : t('toast.copyFailed')}
                          <span
                            className="absolute right-full top-1/2 -translate-y-1/2 border-y-[6px] border-r-[6px] border-y-transparent"
                            style={{ borderRightColor: 'var(--color-surface-elevated)' }}
                            aria-hidden
                          />
                        </div>
                      ) : null}
                    </div>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </ParallaxSection>
  )
}
