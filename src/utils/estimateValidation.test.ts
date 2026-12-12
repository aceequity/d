import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatUsPhoneInput,
  isValidEmail,
  validateEstimateForm,
  createEstimateReceipt,
  INITIAL_ESTIMATE_VALUES,
} from './estimateValidation';
import {
  BUSINESS_INFO,
  CORE_SERVICES,
  CUSTOMER_REVIEWS,
  SERVICE_AREAS,
} from '../data/businessData';

test('formatUsPhoneInput formats 10-digit numbers cleanly', () => {
  assert.equal(formatUsPhoneInput('6238257004'), '(623) 825-7004');
  assert.equal(formatUsPhoneInput('623-555-0192'), '(623) 555-0192');
  assert.equal(formatUsPhoneInput('623'), '(623');
  assert.equal(formatUsPhoneInput(''), '');
});

test('isValidEmail validates standard email syntax', () => {
  assert.equal(isValidEmail('homeowner@example.com'), true);
  assert.equal(isValidEmail('bad-email'), false);
  assert.equal(isValidEmail('missing@tld'), false);
  assert.equal(isValidEmail(''), false);
});

test('validateEstimateForm flags all required empty fields', () => {
  const result = validateEstimateForm(INITIAL_ESTIMATE_VALUES);
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.email);
  assert.ok(result.errors.city);
  assert.ok(result.errors.service);
});

test('validateEstimateForm accepts complete valid request and creates receipt', () => {
  const validValues = {
    name: 'Sarah Jenkins',
    phone: '6235550192',
    email: 'sarah@example.com',
    city: 'Glendale',
    service: 'Pool Equipment Repair & Diagnostics',
    details: 'Variable speed pump showing low flow warning.',
  };

  const result = validateEstimateForm(validValues);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});

  const receipt = createEstimateReceipt(validValues, new Date('2026-06-15T14:05:30Z'));
  assert.equal(receipt.referenceId, 'PBP-0192-0530');
  assert.equal(receipt.values.phone, '(623) 555-0192');
  assert.equal(receipt.values.city, 'Glendale');
});

test('audit compliance: authentic identity, 6 in-house services, no remodeling/resurfacing, no 2019 dates', () => {
  assert.equal(BUSINESS_INFO.rocNumber, 'ROC# 268548');
  assert.equal(BUSINESS_INFO.phoneDisplay, '(623) 825-7004');
  assert.equal(BUSINESS_INFO.copyrightYear, 2026);
  assert.equal(CORE_SERVICES.length, 6);

  // Ensure resurfacing and remodeling are NOT advertised as core services
  for (const service of CORE_SERVICES) {
    const combined = `${service.title} ${service.summary} ${service.highlights.join(' ')}`.toLowerCase();
    assert.equal(combined.includes('resurfacing'), false, `Unexpected resurfacing mention in ${service.id}`);
    assert.equal(combined.includes('remodeling'), false, `Unexpected remodeling mention in ${service.id}`);
  }

  // Ensure verified reviews have no stale 2019 timestamps
  assert.equal(CUSTOMER_REVIEWS.length, 5);
  for (const review of CUSTOMER_REVIEWS) {
    assert.equal(review.quote.includes('2019'), false);
    assert.equal(review.headline.includes('2019'), false);
  }

  // All 10 service areas covered
  assert.equal(SERVICE_AREAS.length, 10);
});
