'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, Copy, ExternalLink, RotateCcw, Send } from 'lucide-react';
import { weddingConfig } from '@/config/wedding.config';
import { useLanguage } from '@/lib/i18n';
import { copyInvitationLink } from '@/lib/share';
import { PaithaniDivider, RoyalMonogram } from '@/components/Ornaments';

type AttendanceChoice = 'attending' | 'declining';

export function Scene9Rsvp() {
  const { lang, t } = useLanguage();
  const formRef = useRef<HTMLFormElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<AttendanceChoice>('attending');
  const [guestCount, setGuestCount] = useState(2);
  const [message, setMessage] = useState('');

  // Post-interaction validation state (never shown prematurely on initial load)
  const [nameTouched, setNameTouched] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [previewMessage, setPreviewMessage] = useState<string | null>(null);
  const [copiedPreview, setCopiedPreview] = useState(false);

  const hasWhatsApp = Boolean(weddingConfig.rsvp.whatsappNumber);

  // Sync aria-invalid smoothly with :user-invalid / fallback state
  useEffect(() => {
    const input = nameInputRef.current;
    if (!input) return;
    const isValid = input.validity.valid && guestName.trim().length >= 2;
    const showInvalid = nameTouched && !isValid;
    setNameError(showInvalid);
    input.setAttribute('aria-invalid', showInvalid ? 'true' : 'false');
    if (showInvalid) {
      input.classList.add('user-invalid-fallback');
      input.classList.remove('user-valid-fallback');
    } else if (nameTouched && isValid) {
      input.classList.remove('user-invalid-fallback');
      input.classList.add('user-valid-fallback');
    }
  }, [guestName, nameTouched]);

  const buildFormattedRsvp = () => {
    const trimmedName = guestName.trim();
    const trimmedMsg = message.trim();
    if (lang === 'mr') {
      const statusText =
        attendance === 'attending'
          ? `सहर्ष उपस्थित राहीन (${guestCount} ${guestCount === 1 ? 'व्यक्ती' : 'व्यक्ती'})`
          : 'क्षमस्व, उपस्थित राहू शकणार नाही';
      return [
        `॥ श्री गणेशाय नमः ॥`,
        `सानिका आणि अथर्व — शुभविवाह प्रतिसाद`,
        `नाव: ${trimmedName}`,
        `उपस्थिती: ${statusText}`,
        trimmedMsg ? `शुभेच्छा संदेश: "${trimmedMsg}"` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    const statusText =
      attendance === 'attending'
        ? `Joyfully Accepts (${guestCount} ${guestCount === 1 ? 'Guest' : 'Guests'})`
        : 'Regretfully Unable to Attend';
    return [
      `Sanika & Atharva — Wedding RSVP`,
      `Guest Name: ${trimmedName}`,
      `Response: ${statusText}`,
      trimmedMsg ? `Blessings & Note: "${trimmedMsg}"` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setNameTouched(true);

    const input = nameInputRef.current;
    const valid = Boolean(input && input.validity.valid && guestName.trim().length >= 2);

    if (!valid) {
      setNameError(true);
      input?.setAttribute('aria-invalid', 'true');
      input?.classList.add('user-invalid-fallback');
      input?.focus();
      return;
    }

    const formatted = buildFormattedRsvp();
    setPreviewMessage(formatted);

    if (weddingConfig.rsvp.whatsappNumber) {
      const digits = weddingConfig.rsvp.whatsappNumber.replace(/[^\d]/g, '');
      const waUrl = `https://wa.me/${digits}?text=${encodeURIComponent(formatted)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  const handleReset = () => {
    setPreviewMessage(null);
    setCopiedPreview(false);
    setNameTouched(false);
    setNameError(false);
    nameInputRef.current?.classList.remove('user-invalid-fallback', 'user-valid-fallback');
  };

  const handleCopyPreview = async () => {
    if (!previewMessage) return;
    const ok = await copyInvitationLink(previewMessage);
    if (ok) {
      setCopiedPreview(true);
      window.setTimeout(() => setCopiedPreview(false), 2400);
    }
  };

  return (
    <section
      id="scene-rsvp"
      aria-labelledby="rsvp-heading"
      className="relative scroll-mt-12 overflow-hidden bg-[var(--color-burgundy)] px-4 pb-20 pt-24 text-[var(--color-ivory)] sm:px-8 sm:py-28"
    >
      {/* Subtle Velvet Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply"
        style={{
          backgroundImage: `url(${weddingConfig.scenes.envelope.velvetTexture})`,
          backgroundSize: '420px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Luxury Ivory Cotton Invitation Response Card */}
        <div className="cotton-paper-surface relative rounded-2xl border-2 border-[var(--color-gold)] p-6 text-[var(--color-ink)] shadow-[0_28px_70px_-18px_rgba(14,2,6,0.72)] sm:p-10 md:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-xl border border-[var(--color-gold)]/45"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <RoyalMonogram initials={weddingConfig.monogram.initials} size={68} tone="burgundy" />
            <p className="mt-3 font-engraved text-[10.5px] tracking-[0.26em] uppercase text-[var(--color-gold)]">
              Répondez S&apos;il Vous Plaît
            </p>
            <h2
              id="rsvp-heading"
              className="fluid-section-title mt-1 font-display font-medium text-[var(--color-burgundy)]"
            >
              {lang === 'mr' ? 'आपली उपस्थिती कळवा' : 'Grace Us With Your Presence'}
            </h2>
            <p className="mt-1 font-display text-base italic text-[var(--color-ink)]/75 sm:text-lg">
              {t(weddingConfig.rsvp.deadlineDisplay)}
            </p>
            <PaithaniDivider className="mt-4 mb-6" />
          </div>

          {previewMessage ? (
            /* Inlaid Response Card Preview (Demo Mode or Post-WhatsApp Confirmation) */
            <div data-testid="rsvp-demo-preview" className="relative z-10 space-y-5 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-emerald)]/40 bg-[var(--color-emerald)]/10 px-4 py-1 text-xs font-medium tracking-wide text-[var(--color-emerald)]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {hasWhatsApp
                    ? lang === 'mr'
                      ? 'WhatsApp संदेश तयार केला आहे'
                      : 'WhatsApp RSVP Prepared'
                    : lang === 'mr'
                      ? 'प्रात्यक्षिक प्रतिसाद नमुना — कोणतीही माहिती पाठवली गेली नाही'
                      : 'Demonstration Preview — Nothing was transmitted'}
                </span>
              </div>

              <div className="rounded-xl border border-[var(--color-gold)]/65 bg-white/80 p-5 text-left shadow-inner">
                <p className="font-engraved text-[10px] tracking-[0.2em] uppercase text-[var(--color-gold)]">
                  {lang === 'mr' ? 'तयार केलेला प्रतिसाद संदेश' : 'Prepared Response Card'}
                </p>
                <pre className="mt-2.5 whitespace-pre-wrap font-display text-lg leading-relaxed text-[var(--color-burgundy)]">
                  {previewMessage}
                </pre>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyPreview}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--color-burgundy)] bg-[var(--color-burgundy)] px-5 py-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-ivory)] transition hover:bg-[var(--color-burgundy-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  {copiedPreview ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>
                    {copiedPreview
                      ? lang === 'mr'
                        ? 'कॉपी केले'
                        : 'Copied'
                      : lang === 'mr'
                        ? 'संदेश कॉपी करा'
                        : 'Copy Response'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  data-testid="rsvp-edit-button"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--color-burgundy)]/40 bg-transparent px-5 py-2 text-xs font-medium tracking-[0.16em] uppercase text-[var(--color-burgundy)] transition hover:bg-[var(--color-burgundy)]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'mr' ? 'बदल करा' : 'Edit Response'}</span>
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="relative z-10 space-y-5">
              {/* Guest Name */}
              <div className="rsvp-field">
                <label
                  htmlFor="rsvp-guest-name"
                  className="block font-engraved text-[11px] tracking-[0.18em] uppercase text-[var(--color-burgundy)]"
                >
                  {lang === 'mr' ? 'अतिथींचे नाव' : 'Guest Full Name'} *
                </label>
                {/* Format hint above input so mobile keyboards / autofill don't cover it */}
                <span id="rsvp-name-hint" className="mt-0.5 block text-xs text-[var(--color-ink)]/65">
                  {lang === 'mr'
                    ? 'उदा. श्री. आणि सौ. कुलकर्णी किंवा आपले पूर्ण नाव'
                    : 'Please enter your name as you would like it on the welcome register'}
                </span>
                <input
                  ref={nameInputRef}
                  id="rsvp-guest-name"
                  name="guestName"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  onBlur={() => setNameTouched(true)}
                  aria-describedby={nameError ? 'rsvp-name-hint rsvp-name-error' : 'rsvp-name-hint'}
                  aria-invalid="false"
                  placeholder={lang === 'mr' ? 'आपले पूर्ण नाव लिहा' : 'e.g., Aarav & Meera Joshi'}
                  className="rsvp-input mt-1.5 w-full rounded-lg border border-[var(--color-gold)]/70 bg-white/85 px-4 py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:border-[var(--color-burgundy)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                />
                <p
                  id="rsvp-name-error"
                  role="alert"
                  className="rsvp-error-msg mt-1.5 items-center gap-1.5 text-xs font-medium text-[#9f1239]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-label="Error" />
                  <span>
                    {lang === 'mr'
                      ? 'कृपया किमान २ अक्षरांचे नाव प्रविष्ट करा.'
                      : 'Please enter a guest name (at least 2 characters).'}
                  </span>
                </p>
              </div>

              {/* Attending / Unable to Attend */}
              <fieldset>
                <legend className="font-engraved text-[11px] tracking-[0.18em] uppercase text-[var(--color-burgundy)]">
                  {lang === 'mr' ? 'उपस्थिती' : 'Attendance'}
                </legend>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                      attendance === 'attending'
                        ? 'border-[var(--color-burgundy)] bg-[var(--color-burgundy)]/8 font-medium text-[var(--color-burgundy)]'
                        : 'border-[var(--color-gold)]/55 bg-white/60 text-[var(--color-ink)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="attending"
                      checked={attendance === 'attending'}
                      onChange={() => setAttendance('attending')}
                      className="h-4 w-4 accent-[var(--color-burgundy)]"
                    />
                    <span>{lang === 'mr' ? 'सहर्ष उपस्थित राहीन' : 'Joyfully Accepts'}</span>
                  </label>

                  <label
                    className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${
                      attendance === 'declining'
                        ? 'border-[var(--color-burgundy)] bg-[var(--color-burgundy)]/8 font-medium text-[var(--color-burgundy)]'
                        : 'border-[var(--color-gold)]/55 bg-white/60 text-[var(--color-ink)]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="attendance"
                      value="declining"
                      checked={attendance === 'declining'}
                      onChange={() => setAttendance('declining')}
                      className="h-4 w-4 accent-[var(--color-burgundy)]"
                    />
                    <span>{lang === 'mr' ? 'उपस्थित राहू शकणार नाही' : 'Unable to Attend'}</span>
                  </label>
                </div>
              </fieldset>

              {/* Number of Guests (only when attending) */}
              {attendance === 'attending' && (
                <div>
                  <label
                    htmlFor="rsvp-guest-count"
                    className="block font-engraved text-[11px] tracking-[0.18em] uppercase text-[var(--color-burgundy)]"
                  >
                    {lang === 'mr' ? 'अतिथी संख्या' : 'Number of Guests'}
                  </label>
                  <select
                    id="rsvp-guest-count"
                    name="guestCount"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="mt-1.5 w-full rounded-lg border border-[var(--color-gold)]/70 bg-white/85 px-4 py-2.5 text-base text-[var(--color-ink)] focus:border-[var(--color-burgundy)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                  >
                    {Array.from({ length: weddingConfig.rsvp.maxGuests }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num}{' '}
                        {lang === 'mr'
                          ? num === 1
                            ? 'व्यक्ती'
                            : 'व्यक्ती'
                          : num === 1
                            ? 'Guest'
                            : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Optional Blessing / Message */}
              <div>
                <label
                  htmlFor="rsvp-message"
                  className="block font-engraved text-[11px] tracking-[0.18em] uppercase text-[var(--color-burgundy)]"
                >
                  {lang === 'mr' ? 'शुभेच्छा व निरोप (ऐच्छिक)' : 'Optional Blessing or Note'}
                </label>
                <textarea
                  id="rsvp-message"
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    lang === 'mr'
                      ? 'वधू-वरांसाठी शुभाशीर्वाद किंवा विशेष विनंती...'
                      : 'Warm wishes for Sanika & Atharva, or dietary/arrival notes...'
                  }
                  className="mt-1.5 w-full rounded-lg border border-[var(--color-gold)]/70 bg-white/85 px-4 py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/40 focus:border-[var(--color-burgundy)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 text-center">
                <button
                  type="submit"
                  data-testid="rsvp-submit"
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--color-gold)] bg-[var(--color-burgundy)] px-7 py-3 text-xs font-medium tracking-[0.2em] uppercase text-[var(--color-ivory)] shadow-md transition hover:bg-[var(--color-burgundy-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-gold)] sm:w-auto"
                >
                  {hasWhatsApp ? (
                    <>
                      <span>{lang === 'mr' ? 'WhatsApp द्वारे पाठवा' : 'Send RSVP via WhatsApp'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{lang === 'mr' ? 'प्रतिसाद पूर्वावलोकन पहा' : 'Preview RSVP Response'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Honest Demonstration Mode Notice */}
          {!hasWhatsApp && (
            <p className="relative z-10 mt-6 border-t border-[var(--color-gold)]/35 pt-4 text-center text-xs leading-relaxed text-[var(--color-ink)]/70">
              {t(weddingConfig.rsvp.demoNotice)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
