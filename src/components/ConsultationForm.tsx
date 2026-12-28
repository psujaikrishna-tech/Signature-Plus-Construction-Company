import React, { useState, useEffect } from 'react';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS } from '../data/studioData';

interface ConsultationFormProps {
  preselectedScope?: string;
}

const PROJECT_TYPES = [
  'New Residence',
  'Interior-Ready Shell',
  'Renovation / Fit-Out',
  'Designer Collaboration',
];

export const ConsultationForm: React.FC<ConsultationFormProps> = ({ preselectedScope }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [area, setArea] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string; area?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedScope) return;
    if (preselectedScope.toLowerCase().includes('interior')) {
      setProjectType('Interior-Ready Shell');
    } else if (preselectedScope.toLowerCase().includes('finish') || preselectedScope.toLowerCase().includes('joinery')) {
      setProjectType('Designer Collaboration');
    } else if (preselectedScope.toLowerCase().includes('structural')) {
      setProjectType('Renovation / Fit-Out');
    } else {
      setProjectType('New Residence');
    }
    setSubmitted(false);
  }, [preselectedScope]);

  const validate = () => {
    const next: { name?: string; contact?: string; area?: string } = {};
    if (!name.trim()) next.name = 'Please share your name.';
    const trimmed = contact.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const digits = trimmed.replace(/\D/g, '');
    const looksLikePhone = digits.length >= 10 && digits.length <= 13;
    if (!trimmed) {
      next.contact = 'Enter a phone number or email address.';
    } else if (!looksLikeEmail && !looksLikePhone) {
      next.contact = 'Provide a valid 10-digit phone number or email.';
    }
    if (!area.trim()) next.area = 'Let us know the neighbourhood or plot location.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName('');
    setContact('');
    setArea('');
    setNotes('');
    setErrors({});
  };

  if (submitted) {
    return (
      <div className="bg-[#FFFFFF] border border-[#D6D6CF] p-8 sm:p-10 space-y-6">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#233D35] shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="text-xs font-mono text-[#233D35]">INQUIRY PREPARED</p>
            <h3 className="font-display text-3xl font-medium text-[#181A18]">
              Thank you, {name.trim()}.
            </h3>
          </div>
        </div>
        <p className="text-[15px] leading-relaxed text-[#525650]">
          Your note regarding <strong className="font-medium text-[#181A18]">{projectType}</strong> in{' '}
          <strong className="font-medium text-[#181A18]">{area.trim()}</strong> has been recorded. For immediate site walkthrough scheduling before 7:30 PM, reach our Thiruvanmiyur office directly.
        </p>

        <div className="border-t border-b border-[#D6D6CF] py-4 space-y-2 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-[#525650] font-mono text-xs">CONTACT</span>
            <span className="text-[#181A18] font-mono tabular-nums">{contact.trim()}</span>
          </div>
          {notes.trim() && (
            <div className="flex flex-wrap justify-between gap-2 pt-1">
              <span className="text-[#525650] font-mono text-xs">BRIEF</span>
              <span className="text-[#181A18] text-right max-w-[34ch]">{notes.trim()}</span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#233D35] text-[#F6F6F4] hover:bg-[#1A2F28] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" />
            <span className="font-mono tabular-nums">{BUSINESS.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={resetForm}
            className="text-sm text-[#525650] hover:text-[#181A18] underline underline-offset-4 decoration-[#D6D6CF] hover:decoration-[#181A18] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Submit another brief
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#FFFFFF] border border-[#D6D6CF] p-7 sm:p-10 space-y-7"
    >
      <div className="space-y-1.5 border-b border-[#D6D6CF] pb-5">
        <p className="text-xs font-mono text-[#525650]">SITE WALKTHROUGH &amp; BRIEF</p>
        <h3 className="font-display text-3xl font-medium text-[#181A18]">
          Start a conversation
        </h3>
      </div>

      {/* Project Type Segmented Buttons */}
      <div className="space-y-2.5">
        <label className="block text-xs font-mono text-[#525650]">PROJECT TYPE</label>
        <div className="flex flex-wrap gap-2">
          {PROJECT_TYPES.map((type) => {
            const active = projectType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => setProjectType(type)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#233D35] text-[#F6F6F4] border-[#233D35]'
                    : 'bg-[#F6F6F4] text-[#181A18] border-[#D6D6CF] hover:border-[#525650]'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <label htmlFor="consult-name" className="block text-xs font-mono text-[#525650]">
            YOUR NAME *
          </label>
          <input
            id="consult-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder="e.g. Ananya Krishnan"
            className="w-full bg-transparent border-b border-[#D6D6CF] focus:border-[#233D35] py-2.5 text-sm text-[#181A18] placeholder:text-[#888C84] outline-none transition-colors"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p className="text-xs text-[#8C2D25] font-medium" role="alert">
              Error: {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="consult-contact" className="block text-xs font-mono text-[#525650]">
            PHONE OR EMAIL *
          </label>
          <input
            id="consult-contact"
            type="text"
            value={contact}
            onChange={(e) => {
              setContact(e.target.value);
              if (errors.contact) setErrors((prev) => ({ ...prev, contact: undefined }));
            }}
            placeholder="98842 00000 or name@studio.in"
            className="w-full bg-transparent border-b border-[#D6D6CF] focus:border-[#233D35] py-2.5 text-sm text-[#181A18] placeholder:text-[#888C84] outline-none transition-colors"
            aria-invalid={Boolean(errors.contact)}
          />
          {errors.contact && (
            <p className="text-xs text-[#8C2D25] font-medium" role="alert">
              Error: {errors.contact}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="consult-area" className="block text-xs font-mono text-[#525650]">
          SITE LOCATION / NEIGHBOURHOOD *
        </label>
        <input
          id="consult-area"
          type="text"
          value={area}
          onChange={(e) => {
            setArea(e.target.value);
            if (errors.area) setErrors((prev) => ({ ...prev, area: undefined }));
          }}
          placeholder="e.g. Thiruvanmiyur, Adyar, Besant Nagar, ECR"
          className="w-full bg-transparent border-b border-[#D6D6CF] focus:border-[#233D35] py-2.5 text-sm text-[#181A18] placeholder:text-[#888C84] outline-none transition-colors"
          aria-invalid={Boolean(errors.area)}
        />
        {errors.area && (
          <p className="text-xs text-[#8C2D25] font-medium" role="alert">
            Error: {errors.area}
          </p>
        )}
      </div>

      <div className="space-y-1.5">
        <label htmlFor="consult-notes" className="block text-xs font-mono text-[#525650]">
          DRAWING STAGE &amp; BRIEF (OPTIONAL)
        </label>
        <textarea
          id="consult-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Share rough built-up area, whether an architect/designer is on board, or desired timeline."
          className="w-full bg-transparent border-b border-[#D6D6CF] focus:border-[#233D35] py-2.5 text-sm text-[#181A18] placeholder:text-[#888C84] outline-none resize-none transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#525650]">
          Or call directly: <a href={BUSINESS.phoneHref} className="font-mono tabular-nums text-[#181A18] hover:text-[#233D35] underline underline-offset-4 decoration-[#D6D6CF]">{BUSINESS.phoneDisplay}</a>
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#233D35] text-[#F6F6F4] hover:bg-[#1A2F28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Request site visit</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
};
