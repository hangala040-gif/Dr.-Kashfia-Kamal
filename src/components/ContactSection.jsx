import React, { useState, useEffect } from 'react';
import {
  MapPin,
  Clock,
  BriefcaseMedical,
  Contact2,
  FileCheck2,
  CheckCircle2,
  Copy,
  Check,
  Send,
} from 'lucide-react';

export default function ContactSection({
  data,
  preselectedSpecialty,
  preselectedChamber,
}) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [chamber, setChamber] = useState(
    preselectedChamber || data.chambers.items[0].name
  );
  const [specialty, setSpecialty] = useState(
    preselectedSpecialty || data.expertise.items[0].title
  );
  const [day, setDay] = useState(data.modals.days[0]);
  const [timeSlot, setTimeSlot] = useState('5:30 PM – 6:30 PM');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedSpecialty) {
      setSpecialty(preselectedSpecialty);
    } else {
      setSpecialty(data.expertise.items[0].title);
    }
    if (preselectedChamber) {
      setChamber(preselectedChamber);
    } else {
      setChamber(data.chambers.items[0].name);
    }
    setDay(data.modals.days[0]);
  }, [preselectedSpecialty, preselectedChamber, data]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digits = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setError('Please enter the patient full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 14) {
      setError('Please enter a valid 11-digit mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    setError('');
    const code = `KK-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef({
      code,
      name: trimmedName,
      age: age.trim(),
      phone: phone.trim(),
      chamber,
      specialty,
      day,
      timeSlot,
      notes: notes.trim(),
    });
  };

  const handleCopy = async () => {
    if (!submittedRef) return;
    const summaryText = `Appointment Request (${submittedRef.code})\nDoctor: ${data.brandName}, ${data.brandRole}\nPatient: ${submittedRef.name}${
      submittedRef.age ? ` (${submittedRef.age})` : ''
    }\nPhone: ${submittedRef.phone}\nChamber: ${submittedRef.chamber}\nSpecialty: ${submittedRef.specialty}\nPreferred: ${
      submittedRef.day
    }, ${submittedRef.timeSlot}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setName('');
    setAge('');
    setPhone('');
    setNotes('');
    setError('');
  };

  return (
    <section
      id="contact"
      className="py-14 sm:py-20 lg:py-28 bg-gradient-to-b from-[#FAFBFD] to-white border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header with Tapering Pink Rules */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-r from-transparent via-[#DF125E]/50 to-[#DF125E]" />
            <h2 className="font-serif-display text-[26px] sm:text-3xl lg:text-[36px] font-bold text-[#0F1E46] tracking-tight">
              {data.contactSection.heading}
            </h2>
            <span className="hidden sm:block h-[1.5px] w-24 bg-gradient-to-l from-transparent via-[#DF125E]/50 to-[#DF125E]" />
          </div>
          <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-lg text-[#0F1E46]/80">
            {data.contactSection.subtitle}
          </p>
        </div>

        {/* Spacious 12-column Chamber Details + Detailed Appointment Form */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Detailed Chamber & Clinical Info */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#DF125E]/15 bg-[#FDF2F6] p-5 sm:p-8 lg:p-10 shadow-[0_6px_24px_rgba(15,30,70,0.03)]">
            <div>
              <p className="text-xs font-semibold text-[#DF125E]">
                {data.contactSection.chamberTitle}
              </p>
              <h3 className="mt-2 font-serif-display text-xl sm:text-2xl lg:text-[26px] font-bold text-[#0F1E46] leading-snug">
                {data.contactSection.hospitalName}
              </h3>

              <div className="mt-6 space-y-5 border-y border-[#DF125E]/15 py-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#DF125E] shadow-xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {data.contactSection.addressLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0F1E46]">
                      {data.contactSection.addressValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#DF125E] shadow-xs">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {data.contactSection.hoursLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0F1E46] tabular-nums">
                      {data.contactSection.hoursValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#DF125E] shadow-xs">
                    <BriefcaseMedical className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {data.contactSection.hospitalRoleLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#0F1E46]">
                      {data.contactSection.hospitalRoleValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#DF125E] shadow-xs">
                    <Contact2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      {data.contactSection.regLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-[#0F1E46] tabular-nums">
                      {data.contactSection.regValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F1E46]">
                <FileCheck2 className="h-4 w-4 text-[#DF125E] shrink-0" />
                <span>{data.contactSection.checklistTitle}</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {data.contactSection.checklist.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F1E46]/85 leading-relaxed"
                  >
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#DF125E] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Large Detailed Appointment & Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(15,30,70,0.04)] flex flex-col justify-center">
            {!submittedRef ? (
              <>
                <h3 className="font-serif-display text-xl sm:text-2xl lg:text-[28px] font-bold text-[#0F1E46]">
                  {data.contactSection.formTitle}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-600">
                  {data.contactSection.formSubtitle}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 sm:mt-7 space-y-4 sm:space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-name"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.modals.patientName}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Ayesha Siddiqua"
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-4 py-3 text-base sm:text-sm text-[#0F1E46] placeholder:text-slate-400 focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-age"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.contactSection.ageLabel}
                      </label>
                      <input
                        id="contact-age"
                        type="text"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder={data.contactSection.agePlaceholder}
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-4 py-3 text-base sm:text-sm text-[#0F1E46] tabular-nums placeholder:text-slate-400 focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.modals.phone}
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="017XX-XXXXXX"
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-4 py-3 text-base sm:text-sm text-[#0F1E46] tabular-nums placeholder:text-slate-400 focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-chamber"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.modals.chamber}
                      </label>
                      <select
                        id="contact-chamber"
                        value={chamber}
                        onChange={(e) => setChamber(e.target.value)}
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-4 py-3 text-base sm:text-sm text-[#0F1E46] focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      >
                        {data.chambers.items.map((c) => (
                          <option key={c.id} value={c.name}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="contact-specialty"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.modals.area}
                      </label>
                      <select
                        id="contact-specialty"
                        value={specialty}
                        onChange={(e) => setSpecialty(e.target.value)}
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-3 py-3 text-base sm:text-sm text-[#0F1E46] focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      >
                        {data.expertise.items.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-day"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.modals.day}
                      </label>
                      <select
                        id="contact-day"
                        value={day}
                        onChange={(e) => setDay(e.target.value)}
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-3 py-3 text-base sm:text-sm text-[#0F1E46] focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      >
                        {data.modals.days.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-time"
                        className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                      >
                        {data.modals.time}
                      </label>
                      <select
                        id="contact-time"
                        value={timeSlot}
                        onChange={(e) => setTimeSlot(e.target.value)}
                        className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-[#FAFBFD] px-3 py-3 text-base sm:text-sm text-[#0F1E46] tabular-nums focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                      >
                        <option value="5:00 PM – 6:00 PM">5:00 PM – 6:00 PM</option>
                        <option value="6:00 PM – 7:00 PM">6:00 PM – 7:00 PM</option>
                        <option value="7:00 PM – 8:00 PM">7:00 PM – 8:00 PM</option>
                        <option value="8:00 PM – 9:00 PM">8:00 PM – 9:00 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-notes"
                      className="block text-xs sm:text-sm font-semibold text-[#0F1E46] mb-1.5"
                    >
                      {data.modals.notes}
                    </label>
                    <textarea
                      id="contact-notes"
                      rows={4}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={data.contactSection.notesPlaceholder}
                      className="w-full rounded-xl border border-slate-300 bg-[#FAFBFD] px-4 py-3 text-base sm:text-sm text-[#0F1E46] placeholder:text-slate-400 focus:border-[#DF125E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DF125E]/20"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs sm:text-sm font-medium text-[#DF125E]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#DF125E] px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md shadow-[#DF125E]/20 transition-all duration-150 hover:bg-[#C40E51] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DF125E] focus-visible:ring-offset-2"
                  >
                    <Send className="h-4 w-4 shrink-0" />
                    <span>{data.contactSection.submitBtn}</span>
                  </button>
                </form>
              </>
            ) : (
              <div className="py-4">
                <div className="flex items-center gap-3 text-emerald-700">
                  <CheckCircle2 className="h-7 w-7 shrink-0" />
                  <h3 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#0F1E46]">
                    {data.modals.recordedTitle}
                  </h3>
                </div>

                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {data.modals.recordedBody}
                </p>

                <div className="mt-6 rounded-2xl border border-[#DF125E]/15 bg-[#FDF5F8] p-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between border-b border-[#DF125E]/15 pb-3">
                    <span className="text-xs font-medium text-slate-500">Reference ID</span>
                    <span className="font-mono text-base font-bold text-[#DF125E] tabular-nums">
                      {submittedRef.code}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600">{data.modals.patientName}</span>
                    <span className="font-semibold text-[#0F1E46] text-right">
                      {submittedRef.name}
                      {submittedRef.age ? ` (${submittedRef.age})` : ''}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600">{data.modals.phone}</span>
                    <span className="font-medium text-[#0F1E46] tabular-nums">
                      {submittedRef.phone}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600">{data.modals.chamber}</span>
                    <span className="font-medium text-[#0F1E46] text-right">
                      {submittedRef.chamber}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600">{data.modals.area}</span>
                    <span className="font-medium text-[#0F1E46] text-right">
                      {submittedRef.specialty}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-600">{data.modals.day}</span>
                    <span className="font-medium text-[#0F1E46] tabular-nums text-right">
                      {submittedRef.day} · {submittedRef.timeSlot}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#0F1E46] px-5 py-3 text-sm font-semibold text-white hover:bg-[#192E66] cursor-pointer"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    <span>{copied ? data.modals.copied : data.modals.copySlip}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-[#0F1E46] hover:bg-slate-50 cursor-pointer"
                  >
                    {data.modals.newRequest}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
