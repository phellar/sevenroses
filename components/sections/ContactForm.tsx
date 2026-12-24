'use client';

import { useActionState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { CircleCheck } from 'lucide-react';
import { sendEnquiry, type ContactState } from '@/app/contact/actions';
import { ButtonArrow, buttonClass } from '@/components/ui/Button';
import { services } from '@/lib/data';

const control =
  'mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-base font-normal text-ink transition-colors duration-200 focus:border-violet focus:outline-2 focus:outline-offset-0 focus:outline-violet/30';
const card = 'rounded-card border border-line bg-white p-6 sm:p-10';
const initial: ContactState = { status: 'idle', attempt: 0 };

function Field({
  id,
  label,
  error,
  className = '',
  children,
}: {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#b3261e]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  const resultRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Take keyboard and screen reader users to the outcome.
  useEffect(() => {
    if (state.status === 'sent') resultRef.current?.focus();
    if (state.errors) formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

  if (state.status === 'sent') {
    return (
      <div ref={resultRef} tabIndex={-1} className={`enter ${card} flex flex-col items-start self-start focus:outline-none`}>
        <CircleCheck className="size-10 text-violet" strokeWidth={1.5} aria-hidden="true" />
        <h2 className="mt-6 text-card text-navy">Your message has been sent</h2>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Thank you for getting in touch. We&rsquo;ll reply to the email address you gave us.
        </p>
      </div>
    );
  }

  const props = (id: keyof NonNullable<ContactState['values']>) => ({
    id,
    name: id,
    defaultValue: state.values?.[id],
    'aria-invalid': state.errors?.[id] ? true : undefined,
    'aria-describedby': state.errors?.[id] ? `${id}-error` : undefined,
    className: `${control} ${state.errors?.[id] ? 'border-[#b3261e]' : 'border-[#8a92a3] hover:border-navy'}`,
  });

  return (
    <form ref={formRef} action={action} className={`${card} relative grid gap-6 sm:grid-cols-2`}>
      <Field id="name" label="Your name" error={state.errors?.name}>
        <input {...props('name')} required maxLength={100} autoComplete="name" />
      </Field>
      <Field id="email" label="Email" error={state.errors?.email}>
        <input {...props('email')} type="email" required maxLength={254} autoComplete="email" />
      </Field>
      <Field id="phone" label="Phone (optional)" error={state.errors?.phone}>
        <input {...props('phone')} type="tel" maxLength={40} autoComplete="tel" />
      </Field>
      <Field id="service" label="What do you need?">
        {/* The key keeps the chosen option when the form resets after an error. */}
        <select key={state.attempt} {...props('service')} defaultValue={state.values?.service ?? services[0].title}>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Something else</option>
        </select>
      </Field>
      <Field id="message" label="Tell us about the project" error={state.errors?.message} className="sm:col-span-2">
        <textarea {...props('message')} required maxLength={5000} rows={6} />
      </Field>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <p role="alert" className="text-[0.9375rem] font-medium text-[#b3261e] not-empty:mb-5">
          {!pending && state.message}
        </p>
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={pending}
            className={`${buttonClass('violet')} cursor-pointer disabled:cursor-wait disabled:opacity-70`}
          >
            {pending ? 'Sending…' : 'Send message'}
            {!pending && <ButtonArrow />}
          </button>
          <p className="text-sm text-muted">
            We only use these details to reply to you. See our{' '}
            <Link href="/privacy" className="font-medium text-violet underline underline-offset-2">
              privacy policy
            </Link>
            .
          </p>
        </div>
      </div>
    </form>
  );
}
