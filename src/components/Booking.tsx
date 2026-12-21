import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { site, bookingServiceOptions } from '../data/site';
import { Reveal } from './Reveal';
import { GoogleRatingBadge } from './GoogleRatingBadge';
import { AlertTriangle, ArrowRight, Check, Info } from './Icons';

/**
 * Booking endpoint. Set VITE_BOOKING_ENDPOINT in your environment (see .env.example)
 * to send requests to a form backend or your own API. When it is empty, the form runs
 * in a clearly labelled demo mode and never claims that a request was sent.
 */
const BOOKING_ENDPOINT = (import.meta.env.VITE_BOOKING_ENDPOINT ?? '').trim();
const IS_DEMO = BOOKING_ENDPOINT.length === 0;
const REQUEST_TIMEOUT_MS = 20000;

type FieldName =
  | 'fullName'
  | 'phone'
  | 'email'
  | 'year'
  | 'make'
  | 'model'
  | 'service'
  | 'date'
  | 'time'
  | 'location'
  | 'notes'
  | 'company';

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'demo' | 'error';

const FIELD_ORDER: FieldName[] = ['fullName', 'phone', 'email', 'year', 'make', 'model', 'service', 'date', 'time', 'location'];

const EMPTY_VALUES: FormValues = {
  fullName: '',
  phone: '',
  email: '',
  year: '',
  make: '',
  model: '',
  service: '',
  date: '',
  time: '',
  location: '',
  notes: '',
  company: '',
};

function todayISO(): string {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function validateField(name: FieldName, values: FormValues, today: string): string | undefined {
  const value = values[name].trim();

  switch (name) {
    case 'fullName':
      if (!value) return 'Please enter your full name.';
      if (value.length < 2) return 'Please enter your full name.';
      return undefined;
    case 'phone': {
      if (!value) return 'Please enter your phone number.';
      const digits = value.replace(/\D/g, '');
      if (!/^[0-9+().\-\s]+$/.test(value) || digits.length < 10 || digits.length > 15) {
        return 'Enter a valid phone number, including area code.';
      }
      return undefined;
    }
    case 'email':
      if (!value) return 'Please enter your email address.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Enter a valid email address, such as name@example.com.';
      return undefined;
    case 'year': {
      if (!value) return 'Please enter your vehicle year.';
      if (!/^\d{4}$/.test(value)) return 'Use a 4-digit year, such as 2022.';
      const year = Number(value);
      const maxYear = new Date().getFullYear() + 1;
      if (year < 1900 || year > maxYear) return `Enter a year between 1900 and ${maxYear}.`;
      return undefined;
    }
    case 'make':
      if (!value) return 'Please enter your vehicle make.';
      return undefined;
    case 'model':
      if (!value) return 'Please enter your vehicle model.';
      return undefined;
    case 'service':
      if (!value) return 'Please choose the service you are interested in.';
      return undefined;
    case 'date':
      if (!value) return 'Please choose a preferred date.';
      if (value < today) return 'Please choose today or a later date.';
      return undefined;
    case 'time':
      if (!value) return 'Please choose a preferred time.';
      return undefined;
    case 'location':
      if (!value) return 'Please enter your city, ZIP code, or service address.';
      if (value.length < 2) return 'Please enter your city, ZIP code, or service address.';
      return undefined;
    case 'notes':
      if (value.length > 1000) return 'Please keep notes under 1000 characters.';
      return undefined;
    case 'company':
      return undefined;
  }
}

function validateAll(values: FormValues, today: string): FormErrors {
  const errors: FormErrors = {};
  for (const name of [...FIELD_ORDER, 'notes'] as FieldName[]) {
    const message = validateField(name, values, today);
    if (message) errors[name] = message;
  }
  return errors;
}

interface BookingProps {
  /** Set from the services dialog so the form is pre-filled with the chosen service. */
  serviceRequest: { name: string; id: number } | null;
}

export function Booking({ serviceRequest }: BookingProps) {
  const { booking } = site;
  const today = useMemo(todayISO, []);
  const [values, setValues] = useState<FormValues>(EMPTY_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [formError, setFormError] = useState('');
  const formRef = useRef<HTMLFormElement | null>(null);
  const inFlight = useRef(false);

  // Pre-select the service chosen from a service dialog.
  useEffect(() => {
    if (!serviceRequest) return;
    setValues((previous) => ({ ...previous, service: serviceRequest.name }));
    setErrors((previous) => ({ ...previous, service: undefined }));
  }, [serviceRequest]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    const { value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
    if (errors[name]) {
      setErrors((previous) => ({ ...previous, [name]: undefined }));
    }
  };

  const handleBlur = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const name = event.target.name as FieldName;
    if (name === 'company') return;
    // Only re-validate fields that already show an error, so first-time typing stays quiet.
    if (!errors[name]) return;
    const message = validateField(name, values, today);
    setErrors((previous) => ({ ...previous, [name]: message }));
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    const first = FIELD_ORDER.find((name) => nextErrors[name]);
    if (!first) return;
    const field = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    field?.focus();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current || status === 'submitting') return;

    const nextErrors = validateAll(values, today);
    setErrors(nextErrors);
    setFormError('');

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(nextErrors);
      return;
    }

    // Honeypot: real visitors never fill this hidden field.
    if (values.company.trim() !== '') {
      setStatus('success');
      return;
    }

    inFlight.current = true;
    setStatus('submitting');

    try {
      if (IS_DEMO) {
        await new Promise((resolve) => window.setTimeout(resolve, 900));
        setStatus('demo');
        return;
      }

      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

      const payload = {
        fullName: values.fullName.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        vehicleYear: values.year.trim(),
        vehicleMake: values.make.trim(),
        vehicleModel: values.model.trim(),
        service: values.service,
        preferredDate: values.date,
        preferredTime: values.time,
        location: values.location.trim(),
        notes: values.notes.trim(),
        source: site.siteUrl.replace(/^https?:\/\//, ''),
        submittedAt: new Date().toISOString(),
      };

      const response = await fetch(BOOKING_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      window.clearTimeout(timeout);

      if (!response.ok) {
        throw new Error(`Booking endpoint responded with status ${response.status}`);
      }

      setStatus('success');
    } catch (error) {
      console.error('Booking request failed:', error);
      const { phone, phoneDisplay, email } = site.contact;
      const fallback = phone
        ? `or call us at ${phoneDisplay || phone}.`
        : email
          ? `or email us at ${email}.`
          : 'Please try again in a moment.';
      setFormError(`We could not send your request right now. Check your connection and try again — ${fallback}`);
      setStatus('error');
    } finally {
      inFlight.current = false;
    }
  };

  const resetForm = () => {
    setValues(EMPTY_VALUES);
    setErrors({});
    setFormError('');
    setStatus('idle');
  };

  const fieldError = (name: FieldName) =>
    errors[name] ? (
      <p className="field__error" id={`${name}-error`} role="alert">
        {errors[name]}
      </p>
    ) : null;

  const describedBy = (name: FieldName, hint = false) => {
    const ids = [];
    if (hint) ids.push(`${name}-hint`);
    if (errors[name]) ids.push(`${name}-error`);
    return ids.length ? ids.join(' ') : undefined;
  };

  const isSubmitting = status === 'submitting';
  const vehicleSummary = [values.year, values.make, values.model].filter(Boolean).join(' ');
  const showConfirmation = status === 'success' || status === 'demo';

  return (
    <section className="section booking" id="booking" aria-labelledby="booking-title">
      <div className="booking__glow" aria-hidden="true" />
      <div className="container">
        <div className="booking__grid">
          <div className="booking__intro">
            <Reveal>
              <p className="eyebrow">{booking.eyebrow}</p>
              <h2 id="booking-title" className="section-title">
                {booking.titleLineOne}
                <br />
                <span className="text-silver">{booking.titleLineTwo}</span>
              </h2>
              <p className="lead booking__lead">{booking.body}</p>
            </Reveal>

            <Reveal delay={120}>
              <ol className="booking__steps">
                {booking.steps.map((step, i) => (
                  <li key={step}>
                    <span className="booking__step-index">{String(i + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={150}>
              <GoogleRatingBadge />
            </Reveal>

            <Reveal delay={180} className="booking__aside">
              <p>
                <strong>Prefer to talk it through?</strong>{' '}
                {site.contact.phone ? (
                  <>
                    Call or text <a href={`tel:${site.contact.phone}`}>{site.contact.phoneDisplay || site.contact.phone}</a>, or
                    send the request with a note and we will reply with a recommendation for your vehicle.
                  </>
                ) : (
                  'Send the request with a note and we will reply with a recommendation for your vehicle.'
                )}
              </p>
            </Reveal>
          </div>

          <Reveal className="booking__panel" delay={100}>
            {IS_DEMO ? (
              <div className="notice notice--info booking__demo-notice" role="note">
                <Info className="notice__icon" />
                <p>{booking.demoNotice}</p>
              </div>
            ) : null}

            {showConfirmation ? (
              <div className={`booking-result${status === 'demo' ? ' booking-result--demo' : ''}`} role="status" aria-live="polite">
                <span className="booking-result__icon" aria-hidden="true">
                  {status === 'demo' ? <Info /> : <Check />}
                </span>
                {status === 'success' ? (
                  <>
                    <h3 className="booking-result__title">Request received.</h3>
                    <p className="booking-result__text">
                      Thank you{values.fullName ? `, ${values.fullName.trim().split(' ')[0]}` : ''}. We have your request
                      and will review it shortly. We will get back to you to confirm availability, timing, and pricing.
                    </p>
                  </>
                ) : (
                  <>
                    <h3 className="booking-result__title">Demo mode — your request was not sent.</h3>
                    <p className="booking-result__text">
                      This form is not connected to a booking system yet, so nothing was sent or stored. Your details
                      were only checked in your browser. Once the booking endpoint is connected, requests will come
                      straight to Top Tier Mobile Detailing.
                    </p>
                  </>
                )}

                <dl className="booking-result__summary">
                  {values.fullName ? (
                    <div>
                      <dt>Name</dt>
                      <dd>{values.fullName.trim()}</dd>
                    </div>
                  ) : null}
                  {vehicleSummary ? (
                    <div>
                      <dt>Vehicle</dt>
                      <dd>{vehicleSummary}</dd>
                    </div>
                  ) : null}
                  {values.service ? (
                    <div>
                      <dt>Service</dt>
                      <dd>{values.service}</dd>
                    </div>
                  ) : null}
                  {values.date ? (
                    <div>
                      <dt>Preferred</dt>
                      <dd>
                        {values.date}
                        {values.time ? ` · ${values.time}` : ''}
                      </dd>
                    </div>
                  ) : null}
                  {values.location ? (
                    <div>
                      <dt>Location</dt>
                      <dd>{values.location.trim()}</dd>
                    </div>
                  ) : null}
                </dl>

                <button type="button" className="btn btn--outline" onClick={resetForm}>
                  Start a New Request
                </button>
              </div>
            ) : (
              <form className="booking-form" ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={isSubmitting}>
                <div className="booking-form__head">
                  <h3 className="booking-form__title">Request a detail</h3>
                  <p className="booking-form__required">
                    Fields marked <span aria-hidden="true">*</span>
                    <span className="visually-hidden">with an asterisk</span> are required.
                  </p>
                </div>

                {formError ? (
                  <div className="notice notice--error" role="alert">
                    <AlertTriangle className="notice__icon" />
                    <p>{formError}</p>
                  </div>
                ) : null}

                {/* Honeypot field — hidden from visitors and assistive tech */}
                <div className="hp-field" aria-hidden="true">
                  <label htmlFor="company">Leave this field empty</label>
                  <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" value={values.company} onChange={handleChange} />
                </div>

                <div className="booking-form__grid">
                  <div className="field field--full">
                    <label htmlFor="fullName">
                      Full name <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      placeholder="First and last name"
                      value={values.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={describedBy('fullName')}
                    />
                    {fieldError('fullName')}
                  </div>

                  <div className="field">
                    <label htmlFor="phone">
                      Phone number <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(951) 555-0123"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={describedBy('phone')}
                    />
                    {fieldError('phone')}
                  </div>

                  <div className="field">
                    <label htmlFor="email">
                      Email address <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={describedBy('email')}
                    />
                    {fieldError('email')}
                  </div>

                  <div className="field field--third">
                    <label htmlFor="year">
                      Vehicle year <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="year"
                      name="year"
                      type="text"
                      inputMode="numeric"
                      maxLength={4}
                      placeholder="2022"
                      value={values.year}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.year)}
                      aria-describedby={describedBy('year')}
                    />
                    {fieldError('year')}
                  </div>

                  <div className="field field--third">
                    <label htmlFor="make">
                      Make <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="make"
                      name="make"
                      type="text"
                      placeholder="BMW"
                      value={values.make}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.make)}
                      aria-describedby={describedBy('make')}
                    />
                    {fieldError('make')}
                  </div>

                  <div className="field field--third">
                    <label htmlFor="model">
                      Model <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="model"
                      name="model"
                      type="text"
                      placeholder="M4"
                      value={values.model}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.model)}
                      aria-describedby={describedBy('model')}
                    />
                    {fieldError('model')}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="service">
                      Desired detailing service <span className="req" aria-hidden="true">*</span>
                    </label>
                    <div className="select-wrap">
                      <select
                        id="service"
                        name="service"
                        value={values.service}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={describedBy('service')}
                      >
                        <option value="">Select a service</option>
                        {bookingServiceOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                        <option value={booking.notSureOption}>{booking.notSureOption}</option>
                      </select>
                    </div>
                    {fieldError('service')}
                  </div>

                  <div className="field">
                    <label htmlFor="date">
                      Preferred date <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={today}
                      value={values.date}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={describedBy('date')}
                    />
                    {fieldError('date')}
                  </div>

                  <div className="field">
                    <label htmlFor="time">
                      Preferred time <span className="req" aria-hidden="true">*</span>
                    </label>
                    <div className="select-wrap">
                      <select
                        id="time"
                        name="time"
                        value={values.time}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-required="true"
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={describedBy('time')}
                      >
                        <option value="">Select a time window</option>
                        {booking.times.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                    </div>
                    {fieldError('time')}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="location">
                      Your location or ZIP code <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      autoComplete="postal-code"
                      placeholder="e.g. Temecula, CA 92590"
                      value={values.location}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={describedBy('location', true)}
                    />
                    <p className="field__hint" id="location-hint">
                      Used only to confirm that we can reach your service address.
                    </p>
                    {fieldError('location')}
                  </div>

                  <div className="field field--full">
                    <label htmlFor="notes">
                      Additional notes <span className="field__optional">(optional)</span>
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      placeholder="Tell us about your vehicle's condition, any problem areas, or preferred parking."
                      value={values.notes}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.notes)}
                      aria-describedby={describedBy('notes')}
                    />
                    {fieldError('notes')}
                  </div>
                </div>

                <div className="booking-form__submit">
                  <button type="submit" className="btn btn--primary btn--lg booking-form__button" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <span className="spinner" aria-hidden="true" />
                        Sending Request…
                      </>
                    ) : (
                      <>
                        Request Your Detail
                        <ArrowRight className="btn__icon" />
                      </>
                    )}
                  </button>
                  <p className="booking-form__privacy">
                    We only use these details to respond to your request. No spam, ever.
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
