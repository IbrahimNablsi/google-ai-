/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  CaseStudyCategory,
  CaseStudyItem,
  CONTACT_EMAIL,
  CONTACT_PHONES,
  CV_PDF_URL,
  Language,
  portfolioData,
} from './data/portfolioData';
import { CaseDiagram } from './components/CaseDiagram';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CvPreviewModal } from './components/CvPreviewModal';

export default function App() {
  const [lang, setLang] = useState<Language>('ar');
  const [activePillarId, setActivePillarId] = useState<string>('frontend');
  const [selectedCategory, setSelectedCategory] = useState<CaseStudyCategory>('all');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudyItem | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Contact form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  const t = portfolioData[lang];
  const isRtl = lang === 'ar';
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const activePillar = useMemo(() => {
    return t.heroPillars.find((p) => p.id === activePillarId) ?? t.heroPillars[0];
  }, [t.heroPillars, activePillarId]);

  const filteredCases = useMemo(() => {
    if (selectedCategory === 'all') return t.caseStudies;
    return t.caseStudies.filter((c) => c.category === selectedCategory);
  }, [t.caseStudies, selectedCategory]);

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      setFormStatus('error');
      return;
    }

    const subject = encodeURIComponent(
      lang === 'ar'
        ? `رسالة تواصل عبر البورتفوليو — ${senderName.trim()}`
        : `Portfolio Inquiry — ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `${senderMessage.trim()}\n\n---\n${senderName.trim()} (${senderEmail.trim()})`
    );

    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    mailtoLink.click();

    setFormStatus('sent');
    setSenderName('');
    setSenderEmail('');
    setSenderMessage('');
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      {/* Top Bar Contract: Strict 3-zone single-row header with subtle 3px Syrian identity top edge */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-[#FAFAFA]/95 backdrop-blur-sm">
        <div className="grid h-[3px] w-full grid-cols-3" aria-hidden="true">
          <div className="bg-[#007A3D]" />
          <div className="bg-white border-b border-zinc-200/70" />
          <div className="bg-[#09090B]" />
        </div>
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="text-lg font-semibold tracking-tight text-zinc-950 whitespace-nowrap shrink-0"
          >
            {t.brandName}
          </a>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
            className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600"
          >
            <a
              href="#work"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.work}
            </a>
            <a
              href="#experience"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.experience}
            </a>
            <a
              href="#skills"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.skills}
            </a>
            <a
              href="#credentials"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.credentials}
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-950 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + mobile menu button on small viewports */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsCvModalOpen(true)}
              className="rounded-lg bg-zinc-950 px-4 py-2 text-xs font-medium text-white hover:bg-[#007A3D] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.primaryCta}
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-label={lang === 'ar' ? 'فتح القائمة' : 'Toggle menu'}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileNavOpen && (
          <div className="border-t border-zinc-200 bg-white px-4 py-3 md:hidden">
            <nav className="flex flex-col gap-1">
              {[
                { href: '#work', label: t.nav.work },
                { href: '#experience', label: t.nav.experience },
                { href: '#skills', label: t.nav.skills },
                { href: '#credentials', label: t.nav.credentials },
                { href: '#contact', label: t.nav.contact },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16">
          {/* Above-the-fold Hero utility row: Location metadata + AR/EN Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-5">
            <p className="text-xs sm:text-sm text-zinc-600">{t.hero.locationLine}</p>

            <div
              role="group"
              aria-label={lang === 'ar' ? 'اختيار اللغة' : 'Language selector'}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1"
            >
              <button
                type="button"
                onClick={() => setLang('ar')}
                aria-pressed={lang === 'ar'}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'ar'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Balanced 2-Column Hero Split */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-sm font-medium text-[#007A3D]">{t.hero.kicker}</p>
                <h1 className="text-[clamp(1.95rem,3.6vw,3.1rem)] font-semibold leading-[1.18] tracking-tight text-zinc-950">
                  {t.hero.headline}
                </h1>
                <p className="max-w-2xl text-base sm:text-[17px] leading-relaxed text-zinc-600">
                  {t.hero.lead}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#007A3D] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#005F2F] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.primaryBtn}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={() => setIsCvModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:border-zinc-400 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileText className="h-4 w-4 text-zinc-600" />
                  <span>{t.hero.secondaryBtn}</span>
                </button>
              </div>
            </div>

            {/* Right Column: Interactive Core Craft Inspector */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6">
                <div>
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#007A3D]">{t.hero.inspectorLabel}</p>
                    <h2 className="text-lg font-semibold text-zinc-950">{t.hero.inspectorTitle}</h2>
                  </div>

                  {/* Interactive Pillar Switcher */}
                  <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg bg-zinc-100 p-1">
                    {t.heroPillars.map((pillar) => {
                      const active = pillar.id === activePillar.id;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          onClick={() => setActivePillarId(pillar.id)}
                          aria-pressed={active}
                          className={`rounded-md px-2 py-2 text-xs font-medium transition-colors truncate ${
                            active
                              ? 'bg-white text-zinc-950 shadow-sm'
                              : 'text-zinc-600 hover:text-zinc-950'
                          }`}
                        >
                          {pillar.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 space-y-3">
                    <p className="text-xs text-zinc-500 font-mono">{activePillar.context}</p>
                    <h3 className="text-base font-semibold text-zinc-950 leading-snug">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600">
                      {activePillar.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-3 border-t border-zinc-200 pt-4">
                  <p className="text-xs font-mono text-zinc-700">
                    {activePillar.tools.join(' · ')}
                  </p>
                  <p className="text-xs text-zinc-500 leading-relaxed">{activePillar.outcome}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Metrics Strip directly below Hero split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white divide-y lg:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-zinc-200">
            {t.metrics.map((metric, idx) => (
              <div key={idx} className="p-5 sm:p-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950 tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-zinc-900">{metric.label}</p>
                <p className="mt-0.5 text-xs text-zinc-500">{metric.sublabel}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Typographic Ribbon Divider */}
        <div className="border-y border-zinc-200 bg-white py-3.5 overflow-hidden">
          <div
            className={`flex w-max items-center gap-8 text-xs font-mono text-zinc-500 ${
              isRtl ? 'animate-marquee-rtl' : 'animate-marquee-ltr'
            }`}
          >
            {[...t.marqueeItems, ...t.marqueeItems].map((item, idx) => (
              <span key={idx} className="flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span aria-hidden="true" className="text-zinc-300">
                  /
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Selected Engineering & Field Practice (Bento Grid) */}
        <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="text-sm font-medium text-[#007A3D]">{t.workSection.kicker}</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                {t.workSection.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {t.workSection.subtitle}
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div
              role="group"
              aria-label={lang === 'ar' ? 'تصفية مجالات العمل' : 'Filter case studies'}
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1 self-start md:self-auto"
            >
              {t.workSection.filters.map((filter) => {
                const active = selectedCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedCategory(filter.id)}
                    aria-pressed={active}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-zinc-950 shadow-sm'
                        : 'text-zinc-600 hover:text-zinc-950'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredCases.map((item, idx) => {
              const isFeatured = selectedCategory === 'all' && idx === 0;
              return (
                <article
                  key={item.id}
                  className={`group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 transition-colors hover:border-zinc-300 ${
                    isFeatured ? 'md:col-span-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center' : ''
                  }`}
                >
                  <div className={isFeatured ? 'lg:col-span-6' : ''}>
                    <CaseDiagram type={item.diagramType} compact={!isFeatured} />
                  </div>

                  <div className={`flex flex-col justify-between ${isFeatured ? 'lg:col-span-6 mt-5 lg:mt-0' : 'mt-5 flex-1'}`}>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 font-mono tabular-nums">
                        <span>{item.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.period}</span>
                      </div>

                      <h3 className="mt-2.5 text-lg sm:text-xl font-semibold text-zinc-950 leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-zinc-500">{item.context}</p>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-4">
                      <p className="text-xs font-mono text-zinc-500 truncate max-w-[260px] sm:max-w-xs">
                        {item.stack.join(' · ')}
                      </p>

                      <button
                        type="button"
                        onClick={() => setActiveCaseStudy(item)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007A3D] hover:text-[#005F2F] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{t.workSection.inspectLabel}</span>
                        <DirectionalArrow className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Work Experience Ledger */}
        <section id="experience" className="border-t border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-medium text-[#007A3D]">{t.experienceSection.kicker}</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                {t.experienceSection.title}
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {t.experienceSection.subtitle}
              </p>
            </div>

            <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
              {t.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 tabular-nums">
                      <span>{exp.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.period}</span>
                    </div>
                    <p className="text-base font-semibold text-zinc-950">{exp.organization}</p>
                    <p className="text-sm text-zinc-500">{exp.location}</p>
                  </div>

                  <div className="md:col-span-8">
                    <h3 className="text-lg font-semibold text-zinc-950">{exp.role}</h3>
                    <ul className="mt-3 space-y-2">
                      {exp.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-zinc-700"
                        >
                          <span aria-hidden="true" className="text-zinc-400 mt-0.5">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical & Core Skills Matrix */}
        <section id="skills" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl space-y-2">
            <p className="text-sm font-medium text-[#007A3D]">{t.skillsSection.kicker}</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
              {t.skillsSection.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              {t.skillsSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {t.skillGroups.map((group) => (
              <div
                key={group.id}
                className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7"
              >
                <div className="border-b border-zinc-200 pb-4">
                  <h3 className="text-lg font-semibold text-zinc-950">
                    {group.index}. {group.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-500">{group.subtitle}</p>
                </div>

                <dl className="mt-4 divide-y divide-zinc-100">
                  {group.items.map((skill, idx) => (
                    <div key={idx} className="py-3 first:pt-1 last:pb-0">
                      <dt className="text-sm font-medium text-zinc-950">{skill.name}</dt>
                      <dd className="mt-0.5 text-xs sm:text-sm text-zinc-600 leading-relaxed">
                        {skill.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </section>

        {/* Education, Certifications, Languages & Official PDF CV */}
        <section id="credentials" className="border-t border-zinc-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <div className="max-w-2xl space-y-2">
              <p className="text-sm font-medium text-[#007A3D]">{t.credentialsSection.kicker}</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                {t.credentialsSection.title}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 space-y-10">
                {/* Education */}
                <div className="border-b border-zinc-200 pb-8">
                  <h3 className="text-sm font-semibold text-zinc-500 mb-3">
                    {t.credentialsSection.educationTitle}
                  </h3>
                  <p className="text-lg sm:text-xl font-semibold text-zinc-950">
                    {t.credentialsSection.degree}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-zinc-600">
                    <span>{t.credentialsSection.university}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{t.credentialsSection.graduated}</span>
                  </div>
                </div>

                {/* Certifications */}
                <div className="border-b border-zinc-200 pb-8">
                  <h3 className="text-sm font-semibold text-zinc-500 mb-4">
                    {t.credentialsSection.certificationsTitle}
                  </h3>
                  <ul className="divide-y divide-zinc-100">
                    {t.certifications.map((cert) => (
                      <li
                        key={cert.id}
                        className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="text-sm sm:text-[15px] font-medium text-zinc-950">
                          {cert.title}
                        </span>
                        <span className="text-xs sm:text-sm text-zinc-500">
                          {cert.issuer}
                          {cert.location ? ` · ${cert.location}` : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Languages */}
                <div>
                  <h3 className="text-sm font-semibold text-zinc-500 mb-4">
                    {t.credentialsSection.languagesTitle}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {t.languages.map((language, idx) => (
                      <div key={idx} className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4">
                        <p className="text-sm font-semibold text-zinc-950">{language.name}</p>
                        <p className="mt-1 text-xs sm:text-sm text-zinc-600">{language.level}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Official CV Document Card */}
              <div className="lg:col-span-5">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8">
                  <div>
                    <div className="rounded-xl border border-zinc-200 bg-white p-5">
                      <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
                        <span className="font-mono text-xs text-zinc-500">PDF · EN / AR</span>
                        <FileText className="h-4 w-4 text-[#007A3D]" />
                      </div>
                      <div className="mt-4 space-y-2">
                        <div className="h-3 w-3/4 rounded bg-zinc-900" />
                        <div className="h-2 w-1/2 rounded bg-zinc-300" />
                        <div className="pt-2 space-y-1.5">
                          <div className="h-2 w-full rounded bg-zinc-200" />
                          <div className="h-2 w-11/12 rounded bg-zinc-200" />
                          <div className="h-2 w-4/5 rounded bg-zinc-200" />
                        </div>
                        <div className="pt-3 grid grid-cols-2 gap-2">
                          <div className="h-8 rounded bg-zinc-100 border border-zinc-200" />
                          <div className="h-8 rounded bg-zinc-100 border border-zinc-200" />
                        </div>
                      </div>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold text-zinc-950">
                      {t.credentialsSection.cvPreviewTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                      {t.credentialsSection.cvPreviewDesc}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setIsCvModalOpen(true)}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#007A3D] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#005F2F] transition-colors whitespace-nowrap shrink-0"
                    >
                      <FileText className="h-4 w-4" />
                      <span>{t.credentialsSection.openCvBtn}</span>
                    </button>

                    <a
                      href={CV_PDF_URL}
                      download="Ibrahim_Alnablsi_ATS_CV_EN_AR.pdf"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="h-4 w-4" />
                      <span>{t.credentialsSection.downloadCvBtn}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Direct Contact Section */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-[#007A3D]">{t.contactSection.kicker}</p>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-950">
                  {t.contactSection.title}
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {t.contactSection.subtitle}
                </p>
              </div>

              <div className="divide-y divide-zinc-200 border-y border-zinc-200">
                {/* Email */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-zinc-500" />
                    <div className="min-w-0">
                      <p className="text-xs text-zinc-500">{t.contactSection.emailLabel}</p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        dir="ltr"
                        className="block truncate text-sm font-medium text-zinc-950 hover:text-[#007A3D] font-mono"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', CONTACT_EMAIL)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#007A3D]" />
                        <span>{t.contactSection.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.contactSection.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phones */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-zinc-500" />
                    <div>
                      <p className="text-xs text-zinc-500">{t.contactSection.phoneLabel}</p>
                      <p dir="ltr" className="text-sm font-medium text-zinc-950 font-mono tabular-nums">
                        {CONTACT_PHONES.join(' / ')}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', CONTACT_PHONES[0])}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedKey === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#007A3D]" />
                        <span>{t.contactSection.copiedLabel}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t.contactSection.copyLabel}</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 space-y-5"
              >
                <h3 className="text-lg font-semibold text-zinc-950">{t.contactSection.formTitle}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      {t.contactSection.namePlaceholder}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (formStatus !== 'idle') setFormStatus('idle');
                      }}
                      placeholder={t.contactSection.namePlaceholder}
                      className="w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#007A3D] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      {t.contactSection.emailPlaceholder}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (formStatus !== 'idle') setFormStatus('idle');
                      }}
                      placeholder={t.contactSection.emailPlaceholder}
                      className="w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#007A3D] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="sr-only">
                    {t.contactSection.messagePlaceholder}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={senderMessage}
                    onChange={(e) => {
                      setSenderMessage(e.target.value);
                      if (formStatus !== 'idle') setFormStatus('idle');
                    }}
                    placeholder={t.contactSection.messagePlaceholder}
                    className="w-full rounded-lg border border-zinc-200 bg-[#FAFAFA] px-4 py-3 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#007A3D] focus:bg-white focus:outline-none transition-colors resize-y"
                  />
                </div>

                {formStatus === 'error' && (
                  <p role="alert" className="text-sm font-medium text-[#CE1126]">
                    {t.contactSection.validationError}
                  </p>
                )}

                {formStatus === 'sent' && (
                  <p role="status" className="text-sm font-medium text-[#007A3D]">
                    {t.contactSection.sentSuccess}
                  </p>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#007A3D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#005F2F] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.contactSection.sendBtn}</span>
                    <DirectionalArrow className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-8 sm:px-6 text-xs sm:text-sm text-zinc-500">
          <p>{t.footer.copyright}</p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="font-medium text-zinc-700 hover:text-zinc-950 transition-colors whitespace-nowrap"
            >
              {lang === 'ar' ? 'English Version' : 'النسخة العربية'}
            </button>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-medium text-zinc-700 hover:text-zinc-950 transition-colors whitespace-nowrap"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Case Study Lightbox Modal */}
      <CaseStudyModal
        item={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        labels={{
          close: t.workSection.modalClose,
          stackLabel: t.workSection.modalStackLabel,
          deliverablesLabel: t.workSection.modalDeliverablesLabel,
        }}
      />

      {/* Official PDF CV Modal */}
      <CvPreviewModal
        open={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
        labels={t.cvModal}
      />
    </div>
  );
}
