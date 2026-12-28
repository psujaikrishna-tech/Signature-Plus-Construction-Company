import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  DISCIPLINES,
  DisciplineItem,
  PROCESS_PHASES,
} from './data/studioData';
import {
  AxonometricMassingSvg,
  HeroArchitecturalPlate,
  NeighborhoodMapSvg,
  PlateMode,
} from './components/ArchitecturalPlates';
import { DisciplineModal } from './components/DisciplineModal';
import { MaterialLibrary } from './components/MaterialLibrary';
import { ConsultationForm } from './components/ConsultationForm';

const PLATE_OPTIONS: { id: PlateMode; label: string }[] = [
  { id: 'elevation', label: 'Elevation' },
  { id: 'plan', label: 'Plan' },
  { id: 'section', label: 'Section' },
];

export default function App() {
  const [plateMode, setPlateMode] = useState<PlateMode>('elevation');
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineItem | null>(null);
  const [activePhaseId, setActivePhaseId] = useState<string>(PROCESS_PHASES[0].id);
  const [preselectedScope, setPreselectedScope] = useState<string | undefined>(undefined);
  const [copiedKey, setCopiedKey] = useState<'phone' | 'address' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activePhase =
    PROCESS_PHASES.find((p) => p.id === activePhaseId) ?? PROCESS_PHASES[0];

  const handleCopy = async (text: string, key: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDiscussScope = (scopeTitle: string) => {
    setPreselectedScope(scopeTitle);
    const el = document.getElementById('studio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F6F6F4] text-[#181A18] flex flex-col">
      {/* Top Bar Contract: Exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#F6F6F4]/95 backdrop-blur-sm border-b border-[#D6D6CF]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-2xl font-semibold tracking-tight text-[#181A18] whitespace-nowrap shrink-0"
          >
            {BUSINESS.shortName}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525650]"
          >
            <a
              href="#practice"
              className="hover:text-[#181A18] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#233D35]"
            >
              Practice
            </a>
            <a
              href="#disciplines"
              className="hover:text-[#181A18] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#233D35]"
            >
              Disciplines
            </a>
            <a
              href="#materials"
              className="hover:text-[#181A18] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#233D35]"
            >
              Materials
            </a>
            <a
              href="#studio"
              className="hover:text-[#181A18] transition-colors whitespace-nowrap shrink-0 hover:underline underline-offset-8 decoration-[#233D35]"
            >
              Studio
            </a>
          </nav>

          {/* Zone 3: 1 primary action (+ compact mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('studio')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-medium bg-[#233D35] text-[#F6F6F4] hover:bg-[#1A2F28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book Visit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#181A18] hover:bg-[#EEEEEA] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D6D6CF] bg-[#F6F6F4] px-6 py-4 space-y-3">
            <a
              href="#practice"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#181A18] border-b border-[#D6D6CF]/60"
            >
              Practice
            </a>
            <a
              href="#disciplines"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#181A18] border-b border-[#D6D6CF]/60"
            >
              Disciplines
            </a>
            <a
              href="#materials"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#181A18] border-b border-[#D6D6CF]/60"
            >
              Materials
            </a>
            <a
              href="#studio"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#181A18] border-b border-[#D6D6CF]/60"
            >
              Studio
            </a>
            <div className="pt-2 flex items-center justify-between gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="text-sm font-mono tabular-nums text-[#233D35]"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => scrollToSection('studio')}
                className="px-4 py-2 text-xs font-medium bg-[#233D35] text-[#F6F6F4]"
              >
                Book Visit
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* HERO SECTION — Split 2-Column with Architectural Drawing Plate */}
        <section className="max-w-[1240px] mx-auto px-6 lg:px-10 pt-12 lg:pt-16 pb-12 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Typographic Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10">
              <div className="space-y-6 lg:pt-4">
                <p className="text-xs font-mono text-[#525650] tracking-wide">
                  Thiruvanmiyur, Chennai · Est. Local Practice
                </p>

                <h1 className="font-display text-[clamp(2.6rem,4.4vw,4.15rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#181A18]">
                  Spaces built with the quiet accuracy designers rely on.
                </h1>

                <p className="text-[15px] sm:text-base leading-[1.68] text-[#525650] max-w-[44ch]">
                  Signature Plus Construction Company delivers ground-up residential builds and interior-ready shells across Shastri Nagar and South Chennai — true plumb lines, calm site coordination, and finishes prepared to last.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('studio')}
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#233D35] text-[#F6F6F4] hover:bg-[#1A2F28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Schedule site walkthrough</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 text-sm font-mono tabular-nums text-[#181A18] hover:text-[#233D35] underline underline-offset-4 decoration-[#D6D6CF] hover:decoration-[#233D35] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#525650]" />
                    <span>{BUSINESS.phoneDisplay}</span>
                  </a>
                </div>

                {/* Drawing Plate Switcher (keeps interactive controls outside header) */}
                <div className="pt-5 border-t border-[#D6D6CF] flex items-center justify-between gap-4">
                  <span className="text-[11px] font-mono text-[#525650]">
                    INSPECT STUDY
                  </span>
                  <div
                    role="tablist"
                    aria-label="Architectural drawing view"
                    className="inline-flex items-center bg-[#EEEEEA] p-1 border border-[#D6D6CF]"
                  >
                    {PLATE_OPTIONS.map((option) => {
                      const active = plateMode === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setPlateMode(option.id)}
                          className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#FFFFFF] text-[#181A18] border border-[#D6D6CF]'
                              : 'text-[#525650] hover:text-[#181A18] border border-transparent'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Architectural Drawing Column */}
            <div className="lg:col-span-7">
              <HeroArchitecturalPlate mode={plateMode} />
            </div>
          </div>

          {/* Full-width 4-Column Verified Info Strip Below Hero Split */}
          <div className="mt-14 pt-6 border-t border-[#D6D6CF] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-1">
              <p className="text-[11px] font-mono text-[#525650]">GOOGLE RATING</p>
              <p className="flex items-center gap-2 text-base font-medium text-[#181A18]">
                <Star className="w-4 h-4 fill-[#8E7147] text-[#8E7147]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{BUSINESS.rating}</span>
                <span className="text-[#525650] font-normal text-sm">
                  · {BUSINESS.reviewCount} reviews
                </span>
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[11px] font-mono text-[#525650]">PRACTICE</p>
              <p className="text-sm font-medium text-[#181A18] leading-snug">
                {BUSINESS.category}
              </p>
            </div>

            <div className="space-y-1">
              <p className="text-[11px] font-mono text-[#525650]">NEIGHBOURHOOD</p>
              <p className="text-sm font-medium text-[#181A18]">
                {BUSINESS.neighborhood}
              </p>
              <p className="text-xs text-[#525650]">{BUSINESS.city}</p>
            </div>

            <div className="space-y-1">
              <p className="text-[11px] font-mono text-[#525650]">HOURS &amp; DESK</p>
              <p className="text-sm font-medium text-[#181A18]">
                {BUSINESS.hoursSummary}
              </p>
              <p className="text-xs font-mono tabular-nums text-[#525650]">
                {BUSINESS.phoneDisplay}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 01: PRACTICE STATEMENT */}
        <section id="practice" className="border-t border-[#D6D6CF] bg-[#FFFFFF]">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-mono text-[#525650] tracking-wide">
                  01 · Practice Philosophy
                </p>
                <p className="text-sm text-[#525650]">
                  Mahatma Gandhi Rd · Chennai 600041
                </p>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-[#181A18]">
                  Good interior design begins long before the first coat of paint or piece of teak arrives.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2 border-t border-[#D6D6CF]/80">
                  <p className="text-[15px] leading-[1.7] text-[#525650]">
                    Every crisp shadow gap, aligned switch plate, and effortless threshold depends on disciplined civil work underneath. We treat structural tolerances and concealed services with the same respect designers bring to stone, timber, and light.
                  </p>
                  <p className="text-[15px] leading-[1.7] text-[#525650]">
                    Rooted in Thiruvanmiyur and trusted across {BUSINESS.reviewCount} verified Google reviews ({BUSINESS.rating} rating), our team works directly with homeowners, architects, and interior studios who value calm execution over site noise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: DISCIPLINES ASYMMETRIC BENTO GRID */}
        <section id="disciplines" className="border-t border-[#D6D6CF] bg-[#F6F6F4]">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-mono text-[#525650] tracking-wide">
                  02 · Core Disciplines
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#181A18] leading-[1.08]">
                  Built from soil to shadow line.
                </h2>
              </div>
              <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#525650] max-w-[46ch]">
                Open any discipline to review our site coordination points and handover checklist designed for architectural and interior teams.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {DISCIPLINES.map((item) => {
                const isWide = Boolean(item.spanWide);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDiscipline(item)}
                    className={`group text-left bg-[#FFFFFF] border border-[#D6D6CF] hover:border-[#233D35] transition-colors duration-200 p-7 sm:p-8 flex flex-col justify-between gap-8 cursor-pointer ${
                      isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                    }`}
                  >
                    <div className={isWide ? 'grid grid-cols-1 sm:grid-cols-12 gap-6 items-start' : 'space-y-5'}>
                      <div className={isWide ? 'sm:col-span-7 space-y-4' : 'space-y-4'}>
                        <div className="flex items-center justify-between text-xs font-mono text-[#525650]">
                          <span className="tabular-nums">{item.index}</span>
                          <span className="truncate ml-3">{item.subtitle}</span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#181A18] leading-tight group-hover:text-[#233D35] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#525650]">
                          {item.summary}
                        </p>
                      </div>

                      {isWide && (
                        <div className="sm:col-span-5 bg-[#F6F6F4] border border-[#D6D6CF]/80 p-3 flex items-center justify-center">
                          <AxonometricMassingSvg />
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#D6D6CF]/80 flex items-center justify-between text-xs font-medium text-[#181A18] group-hover:text-[#233D35] transition-colors">
                      <span>View coordination checklist</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 03: MATERIAL & FINISH LIBRARY */}
        <MaterialLibrary />

        {/* SECTION 04: HANDOVER RHYTHM */}
        <section className="border-t border-[#D6D6CF] bg-[#FFFFFF]">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-mono text-[#525650] tracking-wide">
                  04 · Collaboration Process
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#181A18] leading-[1.08]">
                  Four calm stages from site walk to keys.
                </h2>
              </div>
              <p className="lg:col-span-5 text-[15px] leading-relaxed text-[#525650]">
                Clear checkpoints let designers lock joinery dimensions and lighting specs with confidence.
              </p>
            </div>

            {/* Phase Selector Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#D6D6CF] divide-y sm:divide-y-0 sm:divide-x divide-[#D6D6CF]">
              {PROCESS_PHASES.map((phase) => {
                const isSelected = phase.id === activePhase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => setActivePhaseId(phase.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-6 transition-colors duration-200 cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? 'bg-[#233D35] text-[#F6F6F4]'
                        : 'bg-[#FFFFFF] text-[#181A18] hover:bg-[#F6F6F4]'
                    }`}
                  >
                    <span
                      className={`text-xs font-mono tabular-nums ${
                        isSelected ? 'text-[#D6D6CF]' : 'text-[#525650]'
                      }`}
                    >
                      Stage {phase.index}
                    </span>
                    <span className="font-display text-2xl font-medium leading-tight">
                      {phase.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Detail Panel */}
            <div className="border-x border-b border-[#D6D6CF] bg-[#F6F6F4] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-mono text-[#233D35]">
                  STAGE {activePhase.index} · {activePhase.title.toUpperCase()}
                </p>
                <p className="text-base leading-[1.7] text-[#181A18] max-w-[60ch]">
                  {activePhase.summary}
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-1 gap-5 lg:border-l lg:border-[#D6D6CF] lg:pl-8">
                <div className="space-y-1">
                  <p className="text-[11px] font-mono text-[#525650]">SITE CHECKPOINT</p>
                  <p className="text-sm font-medium text-[#181A18] leading-snug">
                    {activePhase.checkpoint}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-mono text-[#525650]">WHY DESIGNERS CARE</p>
                  <p className="text-sm text-[#525650] leading-relaxed">
                    {activePhase.alignmentNote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: STUDIO LOCATION, VERIFIED DETAILS & INQUIRY */}
        <section id="studio" className="border-t border-[#D6D6CF] bg-[#F6F6F4]">
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Verified Office Card + Neighborhood Schematic */}
              <div className="lg:col-span-6 space-y-7">
                <div className="space-y-3">
                  <p className="text-xs font-mono text-[#525650] tracking-wide">
                    05 · Visit &amp; Contact
                  </p>
                  <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-[#181A18] leading-[1.08]">
                    Meet us in Thiruvanmiyur.
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#525650] max-w-[46ch]">
                    Bring your floor plans, mood board, or bare-shell apartment photos for a practical conversation on structure, timelines, and finish readiness.
                  </p>
                </div>

                {/* Verified Directory Details */}
                <div className="bg-[#FFFFFF] border border-[#D6D6CF] divide-y divide-[#D6D6CF]">
                  <div className="p-6 flex items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono text-[#525650]">OFFICE ADDRESS</p>
                      <address className="not-italic text-sm leading-relaxed text-[#181A18]">
                        {BUSINESS.addressLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(BUSINESS.fullAddress, 'address')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#525650] hover:text-[#181A18] border border-[#D6D6CF] hover:border-[#525650] transition-colors shrink-0 cursor-pointer"
                      aria-label="Copy office address"
                    >
                      {copiedKey === 'address' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#233D35]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono text-[#525650]">DIRECT PHONE</p>
                      <div className="flex items-center gap-3">
                        <a
                          href={BUSINESS.phoneHref}
                          className="text-base font-mono tabular-nums font-medium text-[#181A18] hover:text-[#233D35] transition-colors"
                        >
                          {BUSINESS.phoneDisplay}
                        </a>
                        <button
                          type="button"
                          onClick={() => handleCopy(BUSINESS.phoneDisplay, 'phone')}
                          className="text-[#525650] hover:text-[#181A18] cursor-pointer"
                          aria-label="Copy phone number"
                        >
                          {copiedKey === 'phone' ? (
                            <Check className="w-3.5 h-3.5 text-[#233D35]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-[11px] font-mono text-[#525650]">OPENING HOURS</p>
                      <p className="text-sm font-medium text-[#181A18]">
                        {BUSINESS.hoursSummary}
                      </p>
                      <p className="text-xs text-[#525650]">
                        Rated {BUSINESS.rating} · {BUSINESS.reviewCount} Google reviews
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#F6F6F4] flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={BUSINESS.directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#233D35] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Open in Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                    <span className="text-xs font-mono text-[#525650]">
                      SHASTRI NAGAR · 600041
                    </span>
                  </div>
                </div>

                {/* Architectural Street Schematic */}
                <NeighborhoodMapSvg />
              </div>

              {/* Right: Minimalist Inquiry Form */}
              <div className="lg:col-span-6 lg:sticky lg:top-24">
                <ConsultationForm preselectedScope={preselectedScope} />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET ARCHITECTURAL FOOTER */}
      <footer className="border-t border-[#D6D6CF] bg-[#FFFFFF]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-14 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-2.5">
              <p className="font-display text-2xl font-semibold text-[#181A18]">
                {BUSINESS.fullName}
              </p>
              <p className="text-sm text-[#525650] max-w-[40ch] leading-relaxed">
                {BUSINESS.category} in {BUSINESS.city}. Precision residential execution shaped for lasting interiors.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="text-[11px] font-mono text-[#525650] mb-3">INDEX</p>
              <a href="#practice" className="block text-[#525650] hover:text-[#181A18] transition-colors">
                Practice
              </a>
              <a href="#disciplines" className="block text-[#525650] hover:text-[#181A18] transition-colors">
                Disciplines
              </a>
              <a href="#materials" className="block text-[#525650] hover:text-[#181A18] transition-colors">
                Materials
              </a>
              <a href="#studio" className="block text-[#525650] hover:text-[#181A18] transition-colors">
                Studio &amp; Contact
              </a>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <p className="text-[11px] font-mono text-[#525650] mb-3">OFFICE</p>
              <p className="text-[#525650] leading-relaxed">
                Flat No 16, Astalakshmi Apartment, No. 11, Mahatma Gandhi Rd, Shastri Nagar, Thiruvanmiyur, Chennai 600041
              </p>
              <p className="pt-1">
                <a
                  href={BUSINESS.phoneHref}
                  className="font-mono tabular-nums text-[#181A18] hover:text-[#233D35] transition-colors"
                >
                  {BUSINESS.phoneDisplay}
                </a>
                <span className="mx-2 text-[#D6D6CF]" aria-hidden="true">·</span>
                <span className="text-[#525650]">{BUSINESS.hoursSummary}</span>
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#D6D6CF] flex flex-wrap items-center justify-between gap-4 text-xs text-[#525650]">
            <span>© 2026 {BUSINESS.fullName}. All rights reserved.</span>
            <span className="font-mono tabular-nums">
              {BUSINESS.rating} / 5.0 · {BUSINESS.reviewCount} Google reviews
            </span>
          </div>
        </div>
      </footer>

      {/* Discipline Specification Modal */}
      <DisciplineModal
        discipline={activeDiscipline}
        onClose={() => setActiveDiscipline(null)}
        onBookConsultation={handleDiscussScope}
      />
    </div>
  );
}
