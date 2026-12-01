import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { SERVICE_PILLARS } from '../../content/heroContent';
import type { ActiveDestination } from './HeroActions';

interface HeroDestinationDrawerProps {
  destination: ActiveDestination;
  onClose: () => void;
  onSwitchDestination: (destination: Exclude<ActiveDestination, null>) => void;
}

export function HeroDestinationDrawer({
  destination,
  onClose,
  onSwitchDestination,
}: HeroDestinationDrawerProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [pillar, setPillar] = useState('Financial Advisory');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!destination) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [destination, onClose]);

  useEffect(() => {
    setError('');
    setSubmitted(false);
  }, [destination]);

  if (!destination) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter your full name and a valid business email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#17283D]/45"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-heading"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] h-full overflow-y-auto bg-[#F4F1EA] border-l border-[#DCD8D0] px-6 py-8 md:px-10 md:py-10 flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#DCD8D0] pb-5 mb-8">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#17283D]">
              Northbridge Business Consulting
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close panel"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#DCD8D0] bg-[#FFFFFF] text-[#17283D] rounded-[2px] hover:border-[#17283D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17283D] cursor-pointer transition-colors duration-200"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {destination === 'services' ? (
            <div>
              <div className="w-9 h-[2px] bg-[#B69A72] mb-3" aria-hidden="true" />
              <h2
                id="drawer-heading"
                className="font-display text-[34px] leading-[1.15] font-medium text-[#17283D] mb-4"
              >
                Core Advisory Practice
              </h2>
              <p className="font-sans text-[15px] leading-[1.65] text-[#343B43] mb-8">
                Our engagements center on three core disciplines designed for small and mid-sized enterprises.
              </p>

              <div className="divide-y divide-[#DCD8D0] border-t border-b border-[#DCD8D0]">
                {SERVICE_PILLARS.map((item) => (
                  <div key={item.number} className="py-6">
                    <p className="font-sans text-xs font-semibold tracking-[0.12em] text-[#17283D] mb-1">
                      {item.number}. {item.title}
                    </p>
                    <p className="font-sans text-[14px] leading-[1.6] text-[#343B43] mb-3">
                      {item.summary}
                    </p>
                    <p className="font-sans text-xs text-[#343B43]">
                      {item.capabilities.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onSwitchDestination('contact')}
                  className="w-full min-h-[48px] px-6 py-3.5 bg-[#17283D] text-[#FFFFFF] border border-[#17283D] rounded-[2px] font-sans text-[15px] font-medium tracking-[0.02em] hover:bg-[#1F3550] hover:border-[#B69A72] transition-colors duration-200 cursor-pointer"
                >
                  Schedule a Consultation
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="w-9 h-[2px] bg-[#B69A72] mb-3" aria-hidden="true" />
              <h2
                id="drawer-heading"
                className="font-display text-[34px] leading-[1.15] font-medium text-[#17283D] mb-4"
              >
                Schedule a Consultation
              </h2>
              <p className="font-sans text-[15px] leading-[1.65] text-[#343B43] mb-8">
                Share your company priorities below to arrange an introductory discussion with a Northbridge advisor.
              </p>

              {submitted ? (
                <div className="bg-[#FFFFFF] border border-[#DCD8D0] rounded-[2px] p-6">
                  <p className="font-display text-2xl text-[#17283D] mb-2">
                    Consultation Request Recorded
                  </p>
                  <p className="font-sans text-[14px] leading-[1.6] text-[#343B43] mb-6">
                    Thank you, {name.trim()}. Your inquiry regarding {pillar} has been noted for follow-up at {email.trim()}.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[44px] px-6 py-2.5 bg-[#17283D] text-[#FFFFFF] rounded-[2px] font-sans text-sm font-medium cursor-pointer hover:bg-[#1F3550] transition-colors duration-200"
                  >
                    Return to Homepage
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {error && (
                    <p
                      role="alert"
                      className="font-sans text-sm text-[#17283D] bg-[#FFFFFF] border border-[#17283D] px-4 py-3 rounded-[2px]"
                    >
                      {error}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="consult-name"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#17283D] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="consult-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#DCD8D0] rounded-[2px] font-sans text-[15px] text-[#17283D] focus:border-[#17283D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-company"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#17283D] mb-2"
                    >
                      Company Name
                    </label>
                    <input
                      id="consult-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#DCD8D0] rounded-[2px] font-sans text-[15px] text-[#17283D] focus:border-[#17283D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-email"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#17283D] mb-2"
                    >
                      Business Email *
                    </label>
                    <input
                      id="consult-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#DCD8D0] rounded-[2px] font-sans text-[15px] text-[#17283D] focus:border-[#17283D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="consult-pillar"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#17283D] mb-2"
                    >
                      Primary Area of Interest
                    </label>
                    <select
                      id="consult-pillar"
                      value={pillar}
                      onChange={(e) => setPillar(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#FFFFFF] border border-[#DCD8D0] rounded-[2px] font-sans text-[15px] text-[#17283D] focus:border-[#17283D] focus:outline-none"
                    >
                      <option value="Financial Advisory">01. Financial Advisory</option>
                      <option value="Business Strategy">02. Business Strategy</option>
                      <option value="Operational Efficiency">03. Operational Efficiency</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#17283D] mb-2"
                    >
                      Brief Overview
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#FFFFFF] border border-[#DCD8D0] rounded-[2px] font-sans text-[15px] text-[#17283D] focus:border-[#17283D] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[48px] px-6 py-3.5 bg-[#17283D] text-[#FFFFFF] border border-[#17283D] rounded-[2px] font-sans text-[15px] font-medium tracking-[0.02em] hover:bg-[#1F3550] hover:border-[#B69A72] transition-colors duration-200 cursor-pointer"
                  >
                    Submit Consultation Request
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="pt-8 mt-8 border-t border-[#DCD8D0]">
          <button
            type="button"
            onClick={onClose}
            className="font-sans text-xs font-medium uppercase tracking-[0.12em] text-[#343B43] hover:text-[#17283D] underline underline-offset-4 cursor-pointer"
          >
            Return to Homepage Hero
          </button>
        </div>
      </div>
    </div>
  );
}
