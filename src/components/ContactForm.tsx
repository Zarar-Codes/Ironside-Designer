import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO, PROJECT_TYPE_OPTIONS } from '../data/siteData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ContactFormProps {
  preselectedProjectType?: string;
  preselectedNote?: string;
}

interface FormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  projectBrief: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  projectType: 'New Home Design',
  projectLocation: '',
  projectBrief: '',
};

export const ContactForm: React.FC<ContactFormProps> = ({
  preselectedProjectType,
  preselectedNote,
}) => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ready'>('idle');

  useEffect(() => {
    if (preselectedProjectType) {
      setValues((prev) => ({
        ...prev,
        projectType: preselectedProjectType,
        projectBrief:
          preselectedNote && !prev.projectBrief
            ? `Interested in exploring a similar direction to ${preselectedNote}.`
            : prev.projectBrief,
      }));
    }
  }, [preselectedProjectType, preselectedNote]);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.firstName.trim()) next.firstName = 'Please enter your first name.';
    if (!data.lastName.trim()) next.lastName = 'Please enter your last name.';
    if (!data.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      next.phone = 'Please enter a contact phone number.';
    } else if (data.phone.replace(/[^\d]/g, '').length < 8) {
      next.phone = 'Please enter a valid Australian or international phone number.';
    }
    if (!data.projectType) next.projectType = 'Please select a project type.';
    if (!data.projectLocation.trim()) {
      next.projectLocation = 'Please share the suburb or location of your property.';
    }
    if (!data.projectBrief.trim() || data.projectBrief.trim().length < 15) {
      next.projectBrief = 'Please share a brief overview of your project (at least 15 characters).';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus('submitting');
    window.setTimeout(() => {
      setStatus('ready');
    }, 550);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Enquiry (${values.projectType}) — ${values.firstName} ${values.lastName}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${values.firstName} ${values.lastName}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        `Project Type: ${values.projectType}`,
        `Project Location: ${values.projectLocation}`,
        '',
        'Project Vision:',
        values.projectBrief,
      ].join('\n'),
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  const inputBaseClass =
    'mt-2 block w-full border bg-[#FDFCFA] px-4 py-3.5 font-body text-sm text-[#141413] placeholder:text-[#5C574F]/60 transition-colors focus:outline-none focus:border-[#141413]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-[#F6F4EF] text-[#141413]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Architectural Imagery & Verified Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#9C8056]"
              >
                Start a Conversation
              </motion.p>

              <motion.h2
                id="contact-heading"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#141413] text-[clamp(2rem,4.2vw,3.75rem)]"
              >
                Tell Us What{' '}
                <span className="block mt-1 font-editorial italic font-semibold normal-case tracking-normal text-[#9C8056] text-[1.12em]">
                  You&apos;re Envisioning.
                </span>
              </motion.h2>

              <p className="mt-5 font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
                Whether you are planning a custom new home, reimagining a Brisbane character
                residence, or seeking building design and 3D visualisation support, we welcome the
                opportunity to discuss your site and vision.
              </p>
            </div>

            <div className="mt-8">
              <ArchitecturalImage
                src={BRAND_ASSETS.approachCourtyard}
                alt="Sunlit architectural courtyard detail representing Ironside Designer Homes"
                width={1000}
                height={700}
                className="aspect-[16/10] w-full"
                fallbackTitle="Ironside Studio Albion"
              />
            </div>

            {/* Structured Contact Information */}
            <div className="mt-8 space-y-5 border-t border-[#141413]/14 pt-7 text-sm">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9C8056]" aria-hidden="true" />
                <div>
                  <p className="font-body text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C574F]">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="mt-1 inline-block font-body font-medium text-[#141413] underline decoration-[#9C8056]/60 underline-offset-4 transition-colors hover:text-[#9C8056]"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9C8056]" aria-hidden="true" />
                <div>
                  <p className="font-body text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C574F]">
                    Studio Location
                  </p>
                  <p className="mt-1 font-body font-medium text-[#141413]">
                    {BUSINESS_INFO.locationFull}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9C8056]" aria-hidden="true" />
                <div>
                  <p className="font-body text-[11px] font-semibold tracking-[0.16em] uppercase text-[#5C574F]">
                    Queensland Licensing
                  </p>
                  <p className="mt-1 font-body text-sm text-[#141413] tabular-nums">
                    QBCC {BUSINESS_INFO.qbccDesigner} — Designer
                  </p>
                  <p className="font-body text-sm text-[#141413] tabular-nums">
                    QBCC {BUSINESS_INFO.qbccBuilder} — Builder (Open)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Architectural Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FDFCFA] border border-[#141413]/12 p-6 sm:p-10 lg:p-12">
            {status === 'ready' ? (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-8 space-y-6"
              >
                <div className="inline-flex items-center gap-3 text-[#141413]">
                  <CheckCircle2 className="h-6 w-6 text-[#9C8056]" aria-hidden="true" />
                  <span className="font-display text-xs font-bold tracking-[0.2em] uppercase text-[#9C8056]">
                    Enquiry Summary Prepared
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#141413]">
                  Thank you, {values.firstName}.
                </h3>

                <p className="font-body text-sm sm:text-base leading-relaxed text-[#5C574F]">
                  Your project details for{' '}
                  <strong className="font-semibold text-[#141413]">{values.projectType}</strong> in{' '}
                  <strong className="font-semibold text-[#141413]">{values.projectLocation}</strong>{' '}
                  have been validated and formatted. Because this website demonstration runs without
                  a live mail server connected, click below to send your completed brief directly to
                  the Ironside studio via your email client.
                </p>

                <div className="border-t border-b border-[#141413]/12 py-5 space-y-2 text-xs font-body text-[#5C574F]">
                  <p>
                    <span className="font-semibold text-[#141413]">Recipient:</span>{' '}
                    {BUSINESS_INFO.email}
                  </p>
                  <p>
                    <span className="font-semibold text-[#141413]">Enquirer:</span>{' '}
                    {values.firstName} {values.lastName} ({values.email} · {values.phone})
                  </p>
                  <p>
                    <span className="font-semibold text-[#141413]">Scope:</span>{' '}
                    {values.projectType} — {values.projectLocation}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex items-center gap-2.5 bg-[#141413] px-7 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F4EF] transition-colors hover:bg-[#9C8056]"
                  >
                    <span>Open Pre-Filled Email to Studio</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setValues(INITIAL_VALUES);
                      setStatus('idle');
                    }}
                    className="border border-[#141413]/25 px-6 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors hover:bg-[#EAE5DC]"
                  >
                    Edit or Start New Brief
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="border-b border-[#141413]/12 pb-5">
                  <h3 className="font-display text-xl font-bold uppercase tracking-[-0.01em] text-[#141413]">
                    Project Enquiry Brief
                  </h3>
                  <p className="mt-1 font-body text-xs text-[#5C574F]">
                    All fields are required so our studio can understand your site and goals.
                  </p>
                </div>

                {/* First & Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      value={values.firstName}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.firstName)}
                      aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                      placeholder="Alex"
                      className={`${inputBaseClass} ${
                        errors.firstName ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                      }`}
                    />
                    {errors.firstName && (
                      <p id="firstName-error" role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.firstName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      value={values.lastName}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.lastName)}
                      aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                      placeholder="Morgan"
                      className={`${inputBaseClass} ${
                        errors.lastName ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                      }`}
                    />
                    {errors.lastName && (
                      <p id="lastName-error" role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="name@example.com.au"
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                    >
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="04XX XXX XXX"
                      className={`${inputBaseClass} ${
                        errors.phone ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                      }`}
                    />
                    {errors.phone && (
                      <p id="phone-error" role="alert" className="mt-1.5 text-xs text-[#9B2C2C]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Type & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                    >
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={values.projectType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectType)}
                      className={`${inputBaseClass} ${
                        errors.projectType ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                      }`}
                    >
                      {PROJECT_TYPE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectLocation"
                      className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                    >
                      Project Location
                    </label>
                    <input
                      id="projectLocation"
                      name="projectLocation"
                      type="text"
                      value={values.projectLocation}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.projectLocation)}
                      aria-describedby={errors.projectLocation ? 'projectLocation-error' : undefined}
                      placeholder="e.g. Paddington, New Farm, Ascot, Brisbane"
                      className={`${inputBaseClass} ${
                        errors.projectLocation ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                      }`}
                    />
                    {errors.projectLocation && (
                      <p
                        id="projectLocation-error"
                        role="alert"
                        className="mt-1.5 text-xs text-[#9B2C2C]"
                      >
                        {errors.projectLocation}
                      </p>
                    )}
                  </div>
                </div>

                {/* Tell Us About Your Project */}
                <div>
                  <label
                    htmlFor="projectBrief"
                    className="block font-body text-xs font-semibold tracking-[0.14em] uppercase text-[#141413]"
                  >
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id="projectBrief"
                    name="projectBrief"
                    rows={5}
                    value={values.projectBrief}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.projectBrief)}
                    aria-describedby={errors.projectBrief ? 'projectBrief-error' : undefined}
                    placeholder="Share your site context, whether you are designing a new home, renovating, or exploring design and construction..."
                    className={`${inputBaseClass} resize-y ${
                      errors.projectBrief ? 'border-[#9B2C2C]' : 'border-[#141413]/20'
                    }`}
                  />
                  {errors.projectBrief && (
                    <p
                      id="projectBrief-error"
                      role="alert"
                      className="mt-1.5 text-xs text-[#9B2C2C]"
                    >
                      {errors.projectBrief}
                    </p>
                  )}
                </div>

                {/* Submit Row */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center justify-center gap-3 whitespace-nowrap bg-[#141413] px-8 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F4EF] transition-colors duration-200 hover:bg-[#9C8056] disabled:opacity-60"
                  >
                    <span>
                      {status === 'submitting' ? 'Preparing Enquiry...' : 'Prepare Project Enquiry'}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <p className="font-body text-[11px] leading-relaxed text-[#5C574F] sm:text-right">
                    Validates locally &amp; prepares a direct email brief to{' '}
                    <span className="text-[#141413]">{BUSINESS_INFO.email}</span>.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
