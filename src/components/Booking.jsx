import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CalendarCheck,
  CheckCircle2,
  Clock,
  LoaderCircle,
  MapPin,
  Phone,
} from 'lucide-react';
import { site } from '../data/site';
import {
  formatFaDate,
  getTodayISO,
  getUpcomingDates,
  normalizeMobile,
  toPersianDigits,
} from '../lib/format';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

const emptyForm = { name: '', mobile: '', service: '', date: '', notes: '' };

function validateForm(values, todayISO) {
  const errors = {};
  if (values.name.trim().length < 3) {
    errors.name = 'لطفاً نام و نام خانوادگی خود را کامل وارد کنید.';
  }
  if (!values.mobile.trim()) {
    errors.mobile = 'وارد کردن شماره موبایل الزامی است.';
  } else if (!/^09\d{9}$/.test(normalizeMobile(values.mobile))) {
    errors.mobile = 'شماره موبایل معتبر نیست. نمونه صحیح: ۰۹۱۲۳۴۵۶۷۸۹';
  }
  if (!values.service) {
    errors.service = 'لطفاً خدمت موردنظر را انتخاب کنید.';
  }
  if (!values.date) {
    errors.date = 'لطفاً تاریخ پیشنهادی را انتخاب کنید.';
  } else if (values.date < todayISO) {
    errors.date = 'تاریخ انتخابی باید امروز یا روزهای آینده باشد.';
  }
  if (values.notes.length > 500) {
    errors.notes = 'توضیحات حداکثر می‌تواند ۵۰۰ کاراکتر باشد.';
  }
  return errors;
}

function FieldError({ id, message }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 flex items-start gap-1.5 text-xs leading-6 text-red-600">
      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
      <span>{message}</span>
    </p>
  );
}

export default function Booking({ preselect }) {
  const { booking, services } = site;
  const { info } = booking;
  const reduced = useReducedMotion();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [submitted, setSubmitted] = useState(null);
  const timerRef = useRef(null);
  const dates = useMemo(() => getUpcomingDates(21), []);
  const todayISO = useMemo(() => getTodayISO(), []);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    [],
  );

  useEffect(() => {
    if (!preselect?.title) return;
    window.clearTimeout(timerRef.current);
    setForm((previous) => ({ ...previous, service: preselect.title }));
    setErrors((previous) => ({ ...previous, service: undefined }));
    setSubmitted(null);
    setStatus('idle');
  }, [preselect]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => (previous[name] ? { ...previous, [name]: undefined } : previous));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateForm(form, todayISO);
    setErrors(nextErrors);
    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`booking-${firstError}`)?.focus();
      return;
    }
    setStatus('sending');
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setSubmitted({
        name: form.name.trim(),
        mobile: toPersianDigits(normalizeMobile(form.mobile)),
        service: form.service,
        date: formatFaDate(form.date),
      });
      setStatus('success');
    }, 900);
  };

  const resetForm = () => {
    window.clearTimeout(timerRef.current);
    setForm(emptyForm);
    setErrors({});
    setSubmitted(null);
    setStatus('idle');
  };

  const isSending = status === 'sending';

  return (
    <section id="booking" className="section-pad relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-28 top-20 h-[420px] w-[420px] rounded-full bg-blush/35 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-gold/10 blur-3xl" />
      </div>

      <div className="container-lux relative">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow={booking.eyebrow}
            title={
              <>
                {booking.titleTop}
                <span className="font-semibold text-gold-dark">{booking.titleBottom}</span>
              </>
            }
            description={booking.description}
            className="mx-auto max-w-3xl"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:mt-16 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-5">
            <aside className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-coffee p-8 text-cream sm:p-10">
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                <div className="absolute -left-16 -top-20 h-64 w-64 rounded-full border border-gold/20" />
                <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-gold/10 blur-2xl" />
                <div className="absolute bottom-8 left-8 h-24 w-24 rounded-full border border-cream/10" />
              </div>

              <div className="relative">
                <span className="eyebrow text-gold-light">{info.eyebrow}</span>
                <h3 className="mt-4 text-2xl font-light leading-[1.7] sm:text-[1.7rem]">
                  {info.titleTop}
                  <span className="font-semibold text-gold-light">{info.titleBottom}</span>
                  {' '}
                  است.
                </h3>
                <p className="mt-4 text-sm leading-8 text-cream/60">{info.text}</p>

                <ul className="mt-8 space-y-6">
                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/15 text-gold-light">
                      <Phone className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <div className="text-[11px] text-cream/45">{info.phoneLabel}</div>
                      <div className="mt-1 text-base font-semibold tracking-wide text-cream" dir="rtl">
                        {info.phone}
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/15 text-gold-light">
                      <MapPin className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <div className="text-[11px] text-cream/45">{info.addressLabel}</div>
                      <div className="mt-1 text-sm leading-7 text-cream/85">{info.address}</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/15 text-gold-light">
                      <Clock className="h-[18px] w-[18px]" />
                    </span>
                    <div>
                      <div className="text-[11px] text-cream/45">{info.hoursLabel}</div>
                      {info.hours.map((line) => (
                        <div key={line} className="mt-1 text-sm leading-7 text-cream/85">
                          {line}
                        </div>
                      ))}
                    </div>
                  </li>
                </ul>
              </div>

              <p className="relative mt-8 rounded-2xl border border-gold/25 bg-gold/10 p-4 text-[11px] leading-6 text-cream/60 lg:mt-auto">
                {info.note}
              </p>
            </aside>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="h-full rounded-[32px] border border-beige/60 bg-sand/50 p-6 sm:p-9">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-coffee">فرم درخواست مشاوره</h3>
                <span className="rounded-full border border-gold/30 bg-cream px-3.5 py-1.5 text-[11px] text-gold-dark">
                  {booking.demoNotice}
                </span>
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' && submitted ? (
                  <motion.div
                    key="success"
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[440px] flex-col items-center justify-center text-center"
                    aria-live="polite"
                  >
                    <motion.span
                      initial={reduced ? false : { scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={
                        reduced ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 16, delay: 0.08 }
                      }
                      className="grid h-20 w-20 place-items-center rounded-full bg-gold/15 text-gold-dark"
                    >
                      <CheckCircle2 className="h-10 w-10" strokeWidth={1.6} />
                    </motion.span>

                    <h4 className="mt-6 text-2xl font-semibold text-coffee">
                      درخواست شما در حالت نمایشی ثبت شد
                    </h4>
                    <p className="mt-3 max-w-md text-sm leading-8 text-coffee/65">
                      این فرم صرفاً برای نمایش طراحی است؛ اطلاعات شما به سروری ارسال نشده و{' '}
                      <span className="font-semibold text-coffee">نوبت واقعی ثبت نشده است</span>. در
                      نسخه نهایی، کارشناسان کلینیک برای تأیید زمان با شما تماس می‌گیرند.
                    </p>

                    <dl className="mt-7 grid w-full max-w-md grid-cols-1 gap-3 rounded-2xl border border-beige/60 bg-cream p-5 text-right min-[480px]:grid-cols-2">
                      <div>
                        <dt className="text-[11px] text-coffee/45">نام و نام خانوادگی</dt>
                        <dd className="mt-1 text-sm font-semibold text-coffee">{submitted.name}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-coffee/45">شماره موبایل</dt>
                        <dd className="mt-1 text-sm font-semibold text-coffee" dir="ltr">
                          {submitted.mobile}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-coffee/45">خدمت انتخابی</dt>
                        <dd className="mt-1 text-sm font-semibold text-coffee">{submitted.service}</dd>
                      </div>
                      <div>
                        <dt className="text-[11px] text-coffee/45">تاریخ پیشنهادی</dt>
                        <dd className="mt-1 text-sm font-semibold text-coffee">{submitted.date}</dd>
                      </div>
                    </dl>

                    <button type="button" onClick={resetForm} className="btn-outline mt-7">
                      ثبت درخواست جدید
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.25 }}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                  >
                    <div>
                      <label htmlFor="booking-name" className="field-label">
                        نام و نام خانوادگی <span className="text-gold-dark">*</span>
                      </label>
                      <input
                        id="booking-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="مثلاً سارا محمدی"
                        value={form.name}
                        onChange={handleChange}
                        aria-invalid={errors.name ? 'true' : undefined}
                        aria-describedby={errors.name ? 'booking-name-error' : undefined}
                        className={`field ${errors.name ? 'field-error' : ''}`}
                      />
                      <FieldError id="booking-name-error" message={errors.name} />
                    </div>

                    <div>
                      <label htmlFor="booking-mobile" className="field-label">
                        شماره موبایل <span className="text-gold-dark">*</span>
                      </label>
                      <input
                        id="booking-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        dir="ltr"
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        value={form.mobile}
                        onChange={handleChange}
                        aria-invalid={errors.mobile ? 'true' : undefined}
                        aria-describedby={errors.mobile ? 'booking-mobile-error' : undefined}
                        className={`field text-left ${errors.mobile ? 'field-error' : ''}`}
                      />
                      <FieldError id="booking-mobile-error" message={errors.mobile} />
                    </div>

                    <div>
                      <label htmlFor="booking-service" className="field-label">
                        انتخاب خدمت <span className="text-gold-dark">*</span>
                      </label>
                      <select
                        id="booking-service"
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        aria-invalid={errors.service ? 'true' : undefined}
                        aria-describedby={errors.service ? 'booking-service-error' : undefined}
                        className={`field cursor-pointer ${form.service ? '' : 'text-coffee/45'} ${
                          errors.service ? 'field-error' : ''
                        }`}
                      >
                        <option value="" disabled>
                          {booking.servicesPlaceholder}
                        </option>
                        {services.map((service) => (
                          <option key={service.id} value={service.title} className="text-coffee">
                            {service.title}
                          </option>
                        ))}
                      </select>
                      <FieldError id="booking-service-error" message={errors.service} />
                    </div>

                    <div>
                      <label htmlFor="booking-date" className="field-label">
                        تاریخ پیشنهادی <span className="text-gold-dark">*</span>
                      </label>
                      <select
                        id="booking-date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        aria-invalid={errors.date ? 'true' : undefined}
                        aria-describedby={errors.date ? 'booking-date-error' : undefined}
                        className={`field cursor-pointer ${form.date ? '' : 'text-coffee/45'} ${
                          errors.date ? 'field-error' : ''
                        }`}
                      >
                        <option value="" disabled>
                          انتخاب تاریخ
                        </option>
                        {dates.map((date) => (
                          <option key={date.value} value={date.value} className="text-coffee">
                            {date.label}
                          </option>
                        ))}
                      </select>
                      <FieldError id="booking-date-error" message={errors.date} />
                      {!errors.date && (
                        <p className="mt-2 text-[11px] text-coffee/45">جمعه‌ها کلینیک تعطیل است.</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="booking-notes" className="field-label">
                        توضیحات تکمیلی
                        <span className="mr-1.5 text-[11px] font-normal text-coffee/40">(اختیاری)</span>
                      </label>
                      <textarea
                        id="booking-notes"
                        name="notes"
                        rows={3}
                        maxLength={500}
                        placeholder="اگر سوال یا نکته خاصی دارید، اینجا بنویسید..."
                        value={form.notes}
                        onChange={handleChange}
                        aria-invalid={errors.notes ? 'true' : undefined}
                        aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
                        className={`field resize-none leading-8 ${errors.notes ? 'field-error' : ''}`}
                      />
                      <FieldError id="booking-notes-error" message={errors.notes} />
                    </div>

                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={isSending}
                        className="btn-dark w-full !py-4 sm:w-auto sm:min-w-[240px]"
                      >
                        {isSending ? (
                          <>
                            <LoaderCircle className="h-4 w-4 animate-spin" />
                            در حال ثبت درخواست...
                          </>
                        ) : (
                          <>
                            درخواست رزرو نوبت
                            <ArrowLeft className="h-4 w-4" />
                          </>
                        )}
                      </button>
                      <p className="flex items-center gap-2 text-[11px] leading-6 text-coffee/45">
                        <CalendarCheck className="h-3.5 w-3.5 shrink-0 text-gold-dark" />
                        در نسخه نمایشی هیچ اطلاعاتی ذخیره یا ارسال نمی‌شود.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
