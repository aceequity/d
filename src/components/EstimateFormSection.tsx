import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  CORE_SERVICES,
  SERVICE_AREAS,
} from '../data/businessData';
import {
  createEstimateReceipt,
  formatUsPhoneInput,
  INITIAL_ESTIMATE_VALUES,
  validateEstimateForm,
  type EstimateFormValues,
  type EstimateSubmissionReceipt,
  type EstimateValidationErrors,
} from '../utils/estimateValidation';

interface EstimateFormSectionProps {
  preselectedService: string;
  preselectedCity: string;
}

export function EstimateFormSection({
  preselectedService,
  preselectedCity,
}: EstimateFormSectionProps) {
  const [values, setValues] = useState<EstimateFormValues>(INITIAL_ESTIMATE_VALUES);
  const [errors, setErrors] = useState<EstimateValidationErrors>({});
  const [receipt, setReceipt] = useState<EstimateSubmissionReceipt | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setReceipt(null);
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedCity) {
      setReceipt(null);
      setValues((prev) => ({ ...prev, city: preselectedCity }));
      setErrors((prev) => ({ ...prev, city: undefined }));
    }
  }, [preselectedCity]);

  const handleFieldChange = (field: keyof EstimateFormValues, rawValue: string) => {
    const nextValue = field === 'phone' ? formatUsPhoneInput(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (field !== 'details' && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateEstimateForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setReceipt(createEstimateReceipt(values));
  };

  const handleReset = () => {
    setReceipt(null);
    setValues(INITIAL_ESTIMATE_VALUES);
    setErrors({});
  };

  return (
    <section id="estimate" className="py-20 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Info & Trust Details */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#0082B8] mb-2">
              Free Consultation &amp; Estimate
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0B2545] tracking-tight leading-tight">
              Schedule Your Pool Inspection or Repair Estimate.
            </h2>
            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              Tell us what your pool needs and our Glendale team will follow up promptly with
              straightforward options—no high-pressure sales scripts and no obligation.
            </p>

            <div className="mt-8 space-y-5 pt-7 border-t border-slate-200">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#0B2545] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Call Direct</p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="text-base font-semibold text-[#0B2545] hover:text-[#0082B8] transition-colors tabular-nums whitespace-nowrap"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#0B2545] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Email</p>
                  <a
                    href={BUSINESS_INFO.emailHref}
                    className="text-base font-semibold text-[#0B2545] hover:text-[#0082B8] transition-colors"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#0B2545] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Glendale Address</p>
                  <p className="text-sm font-medium text-[#1E293B]">
                    {BUSINESS_INFO.addressLine1}
                    <br />
                    {BUSINESS_INFO.addressLine2}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0082B8]" aria-hidden="true" />
                <span className="font-mono">{BUSINESS_INFO.rocNumber}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#0082B8]" aria-hidden="true" />
                <span>All Major Cards &amp; Financing</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-[#0082B8]" aria-hidden="true" />
                <span>Residential Service Specialists</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Estimate Form or Instant Confirmation State */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-9">
              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="estimate-confirmation"
                  className="py-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-600"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#0B2545]">
                    Estimate Request Received
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Thank you, <span className="font-semibold text-[#0B2545]">{receipt.values.name}</span>.
                    Your request for{' '}
                    <span className="font-semibold text-[#0B2545]">{receipt.values.service}</span> in{' '}
                    <span className="font-semibold text-[#0B2545]">{receipt.values.city}</span> has
                    been recorded. Our Glendale office will reach out via{' '}
                    <span className="font-semibold text-[#0B2545] tabular-nums whitespace-nowrap">
                      {receipt.values.phone}
                    </span>
                    .
                  </p>

                  <dl className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Confirmation Reference</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-[#0B2545] tabular-nums">
                        {receipt.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Logged At</dt>
                      <dd className="mt-0.5 font-medium text-[#1E293B]">
                        {receipt.submittedAtLabel}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Service Requested</dt>
                      <dd className="mt-0.5 font-medium text-[#1E293B]">
                        {receipt.values.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">City</dt>
                      <dd className="mt-0.5 font-medium text-[#1E293B]">
                        {receipt.values.city}, AZ
                      </dd>
                    </div>
                    {receipt.values.details && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-slate-500">Issue Notes</dt>
                        <dd className="mt-0.5 text-slate-700">{receipt.values.details}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0B2545] hover:bg-[#0082B8] rounded-lg transition-colors tabular-nums whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4 text-[#00A8E8]" aria-hidden="true" />
                      <span>Need Immediate Help? {BUSINESS_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B2545] border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Another Request</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0B2545]">
                      Request a Free Quote
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      For residential pool homeowners in the Greater Phoenix Valley. No solicitors,
                      please.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="estimate-name"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Full Name <span className="text-rose-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="estimate-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={values.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'estimate-name-error' : undefined}
                        placeholder="Jane Miller"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00A8E8] ${
                          errors.name ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.name && (
                        <p id="estimate-name-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label
                        htmlFor="estimate-phone"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Phone Number <span className="text-rose-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="estimate-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'estimate-phone-error' : undefined}
                        placeholder="(623) 555-0192"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border rounded-lg font-mono tabular-nums transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00A8E8] ${
                          errors.phone ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.phone && (
                        <p id="estimate-phone-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Email */}
                    <div>
                      <label
                        htmlFor="estimate-email"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        Email Address <span className="text-rose-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="estimate-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'estimate-email-error' : undefined}
                        placeholder="jane@example.com"
                        className={`w-full px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00A8E8] ${
                          errors.email ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      />
                      {errors.email && (
                        <p id="estimate-email-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* City */}
                    <div>
                      <label
                        htmlFor="estimate-city"
                        className="block text-sm font-medium text-[#1E293B] mb-1.5"
                      >
                        City <span className="text-rose-600" aria-hidden="true">*</span>
                      </label>
                      <select
                        id="estimate-city"
                        name="city"
                        required
                        value={values.city}
                        onChange={(e) => handleFieldChange('city', e.target.value)}
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={errors.city ? 'estimate-city-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00A8E8] ${
                          errors.city ? 'border-rose-500' : 'border-slate-300'
                        }`}
                      >
                        <option value="">Select your city</option>
                        {SERVICE_AREAS.map((area) => (
                          <option key={area.name} value={area.name}>
                            {area.name}, AZ
                          </option>
                        ))}
                        <option value="Other Valley Location">Other Phoenix Valley Area</option>
                      </select>
                      {errors.city && (
                        <p id="estimate-city-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                          {errors.city}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service Needed Dropdown */}
                  <div>
                    <label
                      htmlFor="estimate-service"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Service Needed <span className="text-rose-600" aria-hidden="true">*</span>
                    </label>
                    <select
                      id="estimate-service"
                      name="service"
                      required
                      value={values.service}
                      onChange={(e) => handleFieldChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'estimate-service-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00A8E8] ${
                        errors.service ? 'border-rose-500' : 'border-slate-300'
                      }`}
                    >
                      <option value="">Select a pool service</option>
                      {CORE_SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="estimate-service-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-600">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Issue Details */}
                  <div>
                    <label
                      htmlFor="estimate-details"
                      className="block text-sm font-medium text-[#1E293B] mb-1.5"
                    >
                      Pool &amp; Equipment Details <span className="text-slate-400 font-normal">(Optional)</span>
                    </label>
                    <textarea
                      id="estimate-details"
                      name="details"
                      rows={3}
                      value={values.details}
                      onChange={(e) => handleFieldChange('details', e.target.value)}
                      placeholder="Describe pump noises, heater error codes, water chemistry issues, or preferred callback times..."
                      className="w-full px-3.5 py-2.5 text-sm text-[#1E293B] bg-[#F8FAFC] border border-slate-300 rounded-lg transition-colors focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#00A8E8]"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0B2545] hover:bg-[#0082B8] transition-colors duration-150 rounded-lg cursor-pointer whitespace-nowrap shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00A8E8]"
                    >
                      Request Free Estimate
                    </button>
                    <p className="text-xs text-slate-500">
                      Licensed &amp; Insured · <span className="font-mono">{BUSINESS_INFO.rocNumber}</span>
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
