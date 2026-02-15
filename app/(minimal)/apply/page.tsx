'use client';

import { useState, useEffect, Suspense, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

// Types
interface FormData {
  // Step 1: Vehicle Information
  vehicleYear: string;
  vehicleMake: string;
  vehicleModel: string;
  estimatedMileage: string;
  ownsTitle: string;
  // Step 2: Loan Details
  loanAmount: number;
  fundingTimeframe: string;
  // Step 3: Personal Information
  fullName: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  // Step 4: Consent
  termsConsent: boolean;
  electronicConsent: boolean;
  privacyConsent: boolean;
}

interface FormErrors {
  [key: string]: string;
}

const initialFormData: FormData = {
  vehicleYear: '',
  vehicleMake: '',
  vehicleModel: '',
  estimatedMileage: '',
  ownsTitle: '',
  loanAmount: 5000,
  fundingTimeframe: '',
  fullName: '',
  email: '',
  phone: '',
  streetAddress: '',
  city: '',
  state: '',
  zipCode: '',
  termsConsent: false,
  electronicConsent: false,
  privacyConsent: false,
};

const states = [
  { value: 'CA', label: 'California' },
  { value: 'TX', label: 'Texas' },
  { value: 'WA', label: 'Washington' },
];

const stateFromCity: Record<string, string> = {
  'los-angeles': 'CA',
  'san-diego': 'CA',
  'san-francisco': 'CA',
  'sacramento': 'CA',
  'fresno': 'CA',
  'oakland': 'CA',
  'houston': 'TX',
  'dallas': 'TX',
  'austin': 'TX',
  'san-antonio': 'TX',
  'fort-worth': 'TX',
  'el-paso': 'TX',
  'seattle': 'WA',
  'spokane': 'WA',
  'tacoma': 'WA',
  'vancouver': 'WA',
};

const years = Array.from({ length: 16 }, (_, i) => 2025 - i);

// Component that uses useSearchParams
function LocationParamHandler({ onStateDetected }: { onStateDetected: (state: string) => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const location = searchParams.get('location');
    if (location) {
      const citySlug = location.split('-').slice(0, -1).join('-');
      const state = stateFromCity[citySlug];
      if (state) {
        onStateDetected(state);
      }
    }
  }, [searchParams, onStateDetected]);

  return null;
}

// Loading fallback for the form
function FormLoading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[var(--color-accent-500)] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[var(--color-text-secondary)]">Loading application...</p>
      </div>
    </div>
  );
}

export default function ApplyPage() {
  return (
    <Suspense fallback={<FormLoading />}>
      <ApplyForm />
    </Suspense>
  );
}

function ApplyForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Callback for location param handler
  const handleStateDetected = useCallback((state: string) => {
    setFormData((prev) => ({ ...prev, state }));
  }, []);

  const updateFormData = (field: keyof FormData, value: string | number | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const validateStep = (step: number): boolean => {
    const newErrors: FormErrors = {};

    switch (step) {
      case 1:
        if (!formData.vehicleYear) newErrors.vehicleYear = 'Please select your vehicle year';
        if (!formData.vehicleMake.trim()) newErrors.vehicleMake = 'Please enter vehicle make';
        if (!formData.vehicleModel.trim()) newErrors.vehicleModel = 'Please enter vehicle model';
        if (!formData.estimatedMileage.trim()) newErrors.estimatedMileage = 'Please enter estimated mileage';
        if (!formData.ownsTitle) newErrors.ownsTitle = 'Please indicate if you own the title';
        break;
      case 2:
        if (formData.loanAmount < 1000 || formData.loanAmount > 50000) {
          newErrors.loanAmount = 'Loan amount must be between $1,000 and $50,000';
        }
        if (!formData.fundingTimeframe) newErrors.fundingTimeframe = 'Please select funding timeframe';
        break;
      case 3:
        if (!formData.fullName.trim()) newErrors.fullName = 'Please enter your full name';
        if (!formData.email.trim()) {
          newErrors.email = 'Please enter your email';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email address';
        }
        if (!formData.phone.trim()) {
          newErrors.phone = 'Please enter your phone number';
        } else if (!/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(formData.phone)) {
          newErrors.phone = 'Please enter a valid phone number';
        }
        if (!formData.streetAddress.trim()) newErrors.streetAddress = 'Please enter your street address';
        if (!formData.city.trim()) newErrors.city = 'Please enter your city';
        if (!formData.state) newErrors.state = 'Please select your state';
        if (!formData.zipCode.trim()) {
          newErrors.zipCode = 'Please enter your ZIP code';
        } else if (!/^\d{5}(-\d{4})?$/.test(formData.zipCode)) {
          newErrors.zipCode = 'Please enter a valid ZIP code';
        }
        break;
      case 4:
        if (!formData.termsConsent) newErrors.termsConsent = 'You must agree to the Terms and Conditions';
        if (!formData.electronicConsent) newErrors.electronicConsent = 'You must consent to electronic communications';
        if (!formData.privacyConsent) newErrors.privacyConsent = 'You must acknowledge the Privacy Policy';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-[var(--color-bg-primary)] flex items-center justify-center p-4">
        <div className="max-w-lg w-full text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[var(--color-success)] flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4" style={{ fontFamily: 'var(--font-display)' }}>
            Application Submitted!
          </h1>
          <p className="text-[var(--color-text-secondary)] mb-8">
            Thank you for your application, {formData.fullName.split(' ')[0]}! Our team will review your information and contact you within 24 hours at {formData.phone}.
          </p>
          <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-xl p-6 mb-8">
            <h2 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">What happens next?</h2>
            <ul className="text-left space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[var(--color-accent-500)] text-[var(--color-text-inverse)] text-sm flex items-center justify-center flex-shrink-0">1</span>
                <span className="text-[var(--color-text-secondary)]">We review your application and verify vehicle information</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[var(--color-accent-500)] text-[var(--color-text-inverse)] text-sm flex items-center justify-center flex-shrink-0">2</span>
                <span className="text-[var(--color-text-secondary)]">A loan specialist will call you to discuss your options</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[var(--color-accent-500)] text-[var(--color-text-inverse)] text-sm flex items-center justify-center flex-shrink-0">3</span>
                <span className="text-[var(--color-text-secondary)]">Once approved, receive your funds the same day!</span>
              </li>
            </ul>
          </div>
          <Link href="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      {/* Location parameter handler */}
      <Suspense fallback={null}>
        <LocationParamHandler onStateDetected={handleStateDetected} />
      </Suspense>

      {/* Header */}
      <header className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-subtle)]">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--color-accent-500)] to-[var(--color-accent-600)] flex items-center justify-center">
              <svg className="w-6 h-6 text-[var(--color-text-inverse)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-[var(--color-text-primary)]" style={{ fontFamily: 'var(--font-display)' }}>
              Direct Title Loans
            </span>
          </Link>
          <a href="tel:1-800-555-0123" className="hidden sm:flex items-center gap-2 text-[var(--color-accent-500)]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="font-medium">1-800-555-0123</span>
          </a>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border-subtle)]">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-[var(--color-text-secondary)]">
              Step {currentStep} of 4
            </span>
            <span className="text-sm text-[var(--color-text-muted)]">
              {currentStep === 1 && 'Vehicle Information'}
              {currentStep === 2 && 'Loan Details'}
              {currentStep === 3 && 'Personal Information'}
              {currentStep === 4 && 'Review & Submit'}
            </span>
          </div>
          <div className="h-2 bg-[var(--color-bg-tertiary)] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[var(--color-accent-500)] to-[var(--color-accent-400)] transition-all duration-300"
              style={{ width: `${(currentStep / 4) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-4">
            {['Vehicle', 'Loan', 'Personal', 'Review'].map((label, index) => (
              <div key={label} className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                    index + 1 <= currentStep
                      ? 'bg-[var(--color-accent-500)] text-[var(--color-text-inverse)]'
                      : 'bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]'
                  }`}
                >
                  {index + 1 < currentStep ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    index + 1
                  )}
                </div>
                <span className="text-xs mt-1 text-[var(--color-text-muted)] hidden sm:block">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Step 1: Vehicle Information */}
        {currentStep === 1 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              Tell us about your vehicle
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">
              We need some basic information about your car to provide an accurate loan estimate.
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Vehicle Year *
                </label>
                <select
                  value={formData.vehicleYear}
                  onChange={(e) => updateFormData('vehicleYear', e.target.value)}
                  className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                    errors.vehicleYear ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                  }`}
                >
                  <option value="">Select year</option>
                  {years.map((year) => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
                {errors.vehicleYear && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.vehicleYear}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Vehicle Make *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Toyota"
                    value={formData.vehicleMake}
                    onChange={(e) => updateFormData('vehicleMake', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.vehicleMake ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  />
                  {errors.vehicleMake && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.vehicleMake}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Vehicle Model *
                  </label>
                  <input
                    type="text"
                    placeholder="e.g., Camry"
                    value={formData.vehicleModel}
                    onChange={(e) => updateFormData('vehicleModel', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.vehicleModel ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  />
                  {errors.vehicleModel && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.vehicleModel}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Estimated Mileage *
                </label>
                <input
                  type="number"
                  placeholder="e.g., 50000"
                  value={formData.estimatedMileage}
                  onChange={(e) => updateFormData('estimatedMileage', e.target.value)}
                  className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                    errors.estimatedMileage ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                  }`}
                />
                {errors.estimatedMileage && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.estimatedMileage}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Do you own the title? *
                </label>
                <div className="flex gap-4">
                  {['Yes', 'No'].map((option) => (
                    <label
                      key={option}
                      className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 border rounded-lg cursor-pointer transition-colors ${
                        formData.ownsTitle === option
                          ? 'bg-[var(--color-accent-500)] border-[var(--color-accent-500)] text-[var(--color-text-inverse)]'
                          : 'bg-[var(--color-surface-card)] border-[var(--color-border-medium)] text-[var(--color-text-primary)] hover:border-[var(--color-accent-500)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="ownsTitle"
                        value={option}
                        checked={formData.ownsTitle === option}
                        onChange={(e) => updateFormData('ownsTitle', e.target.value)}
                        className="sr-only"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {errors.ownsTitle && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.ownsTitle}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Loan Details */}
        {currentStep === 2 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              How much do you need?
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">
              Select your desired loan amount and when you need the funds.
            </p>

            <div className="space-y-8">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Desired Loan Amount: <span className="text-[var(--color-accent-500)] font-bold">{formatCurrency(formData.loanAmount)}</span>
                </label>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="500"
                  value={formData.loanAmount}
                  onChange={(e) => updateFormData('loanAmount', parseInt(e.target.value))}
                  className="w-full h-2 bg-[var(--color-bg-tertiary)] rounded-lg appearance-none cursor-pointer accent-[var(--color-accent-500)]"
                />
                <div className="flex justify-between mt-2 text-sm text-[var(--color-text-muted)]">
                  <span>$1,000</span>
                  <span>$50,000</span>
                </div>
                {errors.loanAmount && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.loanAmount}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  How soon do you need funds? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { value: 'today', label: 'Today', icon: '⚡' },
                    { value: '1-3-days', label: '1-3 Days', icon: '📅' },
                    { value: 'this-week', label: 'This Week', icon: '📆' },
                  ].map((option) => (
                    <label
                      key={option.value}
                      className={`flex flex-col items-center gap-2 px-4 py-6 border rounded-xl cursor-pointer transition-all ${
                        formData.fundingTimeframe === option.value
                          ? 'bg-[var(--color-accent-500)] border-[var(--color-accent-500)] text-[var(--color-text-inverse)] shadow-lg'
                          : 'bg-[var(--color-surface-card)] border-[var(--color-border-medium)] text-[var(--color-text-primary)] hover:border-[var(--color-accent-500)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="fundingTimeframe"
                        value={option.value}
                        checked={formData.fundingTimeframe === option.value}
                        onChange={(e) => updateFormData('fundingTimeframe', e.target.value)}
                        className="sr-only"
                      />
                      <span className="text-2xl">{option.icon}</span>
                      <span className="font-medium">{option.label}</span>
                    </label>
                  ))}
                </div>
                {errors.fundingTimeframe && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.fundingTimeframe}</p>}
              </div>

              <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-xl p-6">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">Your Loan Summary</h3>
                <div className="space-y-2 text-[var(--color-text-secondary)]">
                  <div className="flex justify-between">
                    <span>Vehicle:</span>
                    <span className="font-medium text-[var(--color-text-primary)]">
                      {formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Loan Amount:</span>
                    <span className="font-medium text-[var(--color-accent-500)]">{formatCurrency(formData.loanAmount)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Personal Information */}
        {currentStep === 3 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              Your contact information
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">
              We need your details to process your application and contact you.
            </p>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={formData.fullName}
                  onChange={(e) => updateFormData('fullName', e.target.value)}
                  className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                    errors.fullName ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                  }`}
                />
                {errors.fullName && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.fullName}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.email ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  />
                  {errors.email && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => updateFormData('phone', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.phone ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  />
                  {errors.phone && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                  Street Address *
                </label>
                <input
                  type="text"
                  placeholder="123 Main Street"
                  value={formData.streetAddress}
                  onChange={(e) => updateFormData('streetAddress', e.target.value)}
                  className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                    errors.streetAddress ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                  }`}
                />
                {errors.streetAddress && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.streetAddress}</p>}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="col-span-2 sm:col-span-2">
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    placeholder="Los Angeles"
                    value={formData.city}
                    onChange={(e) => updateFormData('city', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.city ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  />
                  {errors.city && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    State *
                  </label>
                  <select
                    value={formData.state}
                    onChange={(e) => updateFormData('state', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.state ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  >
                    <option value="">State</option>
                    {states.map((state) => (
                      <option key={state.value} value={state.value}>{state.value}</option>
                    ))}
                  </select>
                  {errors.state && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.state}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    placeholder="90001"
                    value={formData.zipCode}
                    onChange={(e) => updateFormData('zipCode', e.target.value)}
                    className={`w-full px-4 py-3 bg-[var(--color-surface-card)] border rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-500)] ${
                      errors.zipCode ? 'border-[var(--color-error)]' : 'border-[var(--color-border-medium)]'
                    }`}
                  />
                  {errors.zipCode && <p className="mt-1 text-sm text-[var(--color-error)]">{errors.zipCode}</p>}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Review & Submit */}
        {currentStep === 4 && (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2" style={{ fontFamily: 'var(--font-display)' }}>
              Review your application
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-8">
              Please review the information below and submit your application.
            </p>

            <div className="space-y-6">
              {/* Vehicle Summary */}
              <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Vehicle Information</h3>
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="text-sm text-[var(--color-accent-500)] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-[var(--color-text-muted)]">Vehicle:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">
                      {formData.vehicleYear} {formData.vehicleMake} {formData.vehicleModel}
                    </p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Mileage:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">
                      {parseInt(formData.estimatedMileage).toLocaleString()} miles
                    </p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Title Status:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">{formData.ownsTitle === 'Yes' ? 'Owned' : 'Not Owned'}</p>
                  </div>
                </div>
              </div>

              {/* Loan Summary */}
              <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Loan Details</h3>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="text-sm text-[var(--color-accent-500)] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-[var(--color-text-muted)]">Requested Amount:</span>
                    <p className="text-[var(--color-accent-500)] font-bold text-xl">{formatCurrency(formData.loanAmount)}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Funding Timeline:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">
                      {formData.fundingTimeframe === 'today' && 'Today'}
                      {formData.fundingTimeframe === '1-3-days' && '1-3 Days'}
                      {formData.fundingTimeframe === 'this-week' && 'This Week'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contact Summary */}
              <div className="bg-[var(--color-surface-card)] border border-[var(--color-border-subtle)] rounded-xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Contact Information</h3>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="text-sm text-[var(--color-accent-500)] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-[var(--color-text-muted)]">Name:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">{formData.fullName}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Email:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">{formData.email}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Phone:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">{formData.phone}</p>
                  </div>
                  <div>
                    <span className="text-[var(--color-text-muted)]">Address:</span>
                    <p className="text-[var(--color-text-primary)] font-medium">
                      {formData.streetAddress}, {formData.city}, {formData.state} {formData.zipCode}
                    </p>
                  </div>
                </div>
              </div>

              {/* Consent Checkboxes */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">Agreements</h3>

                <label className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.termsConsent
                    ? 'border-[var(--color-accent-500)] bg-[var(--color-accent-500)]/10'
                    : errors.termsConsent
                      ? 'border-[var(--color-error)]'
                      : 'border-[var(--color-border-medium)]'
                }`}>
                  <input
                    type="checkbox"
                    checked={formData.termsConsent}
                    onChange={(e) => updateFormData('termsConsent', e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-[var(--color-border-medium)] text-[var(--color-accent-500)] focus:ring-[var(--color-accent-500)]"
                  />
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    I agree to the <Link href="/terms" className="text-[var(--color-accent-500)] hover:underline">Terms and Conditions</Link> *
                  </span>
                </label>
                {errors.termsConsent && <p className="text-sm text-[var(--color-error)]">{errors.termsConsent}</p>}

                <label className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.electronicConsent
                    ? 'border-[var(--color-accent-500)] bg-[var(--color-accent-500)]/10'
                    : errors.electronicConsent
                      ? 'border-[var(--color-error)]'
                      : 'border-[var(--color-border-medium)]'
                }`}>
                  <input
                    type="checkbox"
                    checked={formData.electronicConsent}
                    onChange={(e) => updateFormData('electronicConsent', e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-[var(--color-border-medium)] text-[var(--color-accent-500)] focus:ring-[var(--color-accent-500)]"
                  />
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    I consent to receive electronic communications (E-Consent) *
                  </span>
                </label>
                {errors.electronicConsent && <p className="text-sm text-[var(--color-error)]">{errors.electronicConsent}</p>}

                <label className={`flex items-start gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${
                  formData.privacyConsent
                    ? 'border-[var(--color-accent-500)] bg-[var(--color-accent-500)]/10'
                    : errors.privacyConsent
                      ? 'border-[var(--color-error)]'
                      : 'border-[var(--color-border-medium)]'
                }`}>
                  <input
                    type="checkbox"
                    checked={formData.privacyConsent}
                    onChange={(e) => updateFormData('privacyConsent', e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-[var(--color-border-medium)] text-[var(--color-accent-500)] focus:ring-[var(--color-accent-500)]"
                  />
                  <span className="text-sm text-[var(--color-text-secondary)]">
                    I have read and acknowledge the <Link href="/privacy" className="text-[var(--color-accent-500)] hover:underline">Privacy Policy</Link> *
                  </span>
                </label>
                {errors.privacyConsent && <p className="text-sm text-[var(--color-error)]">{errors.privacyConsent}</p>}
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-10 pt-6 border-t border-[var(--color-border-subtle)]">
          {currentStep > 1 ? (
            <button
              onClick={handleBack}
              className="btn btn-secondary"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </button>
          ) : (
            <div />
          )}

          {currentStep < 4 ? (
            <button onClick={handleNext} className="btn btn-primary">
              Continue
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="btn btn-primary btn-lg"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  Submit Application
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Security Badge */}
      <div className="max-w-3xl mx-auto px-4 pb-8">
        <div className="flex items-center justify-center gap-2 text-sm text-[var(--color-text-muted)]">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Your information is encrypted and secure</span>
        </div>
      </div>
    </div>
  );
}
