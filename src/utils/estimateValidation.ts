export interface EstimateFormValues {
  name: string;
  phone: string;
  email: string;
  city: string;
  service: string;
  details: string;
}

export interface EstimateValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
  city?: string;
  service?: string;
}

export interface EstimateValidationResult {
  isValid: boolean;
  errors: EstimateValidationErrors;
}

export interface EstimateSubmissionReceipt {
  referenceId: string;
  submittedAtLabel: string;
  values: EstimateFormValues;
}

export const INITIAL_ESTIMATE_VALUES: EstimateFormValues = {
  name: '',
  phone: '',
  email: '',
  city: '',
  service: '',
  details: '',
};

export function normalizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function formatUsPhoneInput(raw: string): string {
  const digits = normalizePhoneDigits(raw).slice(0, 10);
  if (digits.length === 0) return '';
  if (digits.length <= 3) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function validateEstimateForm(
  values: EstimateFormValues
): EstimateValidationResult {
  const errors: EstimateValidationErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const phoneDigits = normalizePhoneDigits(values.phone);
  if (phoneDigits.length < 10) {
    errors.phone = 'Enter a valid 10-digit phone number.';
  }

  if (!isValidEmail(values.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.city.trim()) {
    errors.city = 'Select your city in the Greater Phoenix Valley.';
  }

  if (!values.service.trim()) {
    errors.service = 'Select the pool service you need.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createEstimateReceipt(
  values: EstimateFormValues,
  now: Date = new Date()
): EstimateSubmissionReceipt {
  const digits = normalizePhoneDigits(values.phone).slice(-4).padStart(4, '0');
  const timeCode = String(now.getMinutes()).padStart(2, '0') + String(now.getSeconds()).padStart(2, '0');
  const referenceId = `PBP-${digits}-${timeCode}`;

  const submittedAtLabel = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

  return {
    referenceId,
    submittedAtLabel,
    values: {
      name: values.name.trim(),
      phone: formatUsPhoneInput(values.phone),
      email: values.email.trim(),
      city: values.city.trim(),
      service: values.service.trim(),
      details: values.details.trim(),
    },
  };
}
