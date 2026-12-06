'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';
import { services } from '@/lib/content';

export function BookForm({ locale }: { locale: Locale }) {
  const [sent, setSent] = useState(false);
  const ar = locale === 'ar';
  return (
    <form
      className="form"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="field">
        <label htmlFor="name">{ar ? 'الاسم' : 'Name'}</label>
        <input id="name" required placeholder={ar ? 'الاسم الكامل' : 'Full name'} />
      </div>
      <div className="row-2">
        <div className="field">
          <label htmlFor="phone">{ar ? 'الموبايل' : 'Phone'}</label>
          <input id="phone" required inputMode="tel" placeholder="+20 1XX XXX XXXX" dir="ltr" />
        </div>
        <div className="field">
          <label htmlFor="email">{ar ? 'الإيميل (اختياري)' : 'Email (optional)'}</label>
          <input id="email" type="email" placeholder="you@example.com" dir="ltr" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="service">{ar ? 'الخدمة' : 'Service'}</label>
        <select id="service">
          {services.map((service) => (
            <option key={service.slug}>{service.name[locale]}</option>
          ))}
        </select>
      </div>
      <div className="row-2">
        <div className="field">
          <label htmlFor="date">{ar ? 'اليوم المفضل' : 'Preferred day'}</label>
          <input id="date" type="date" dir="ltr" />
        </div>
        <div className="field">
          <label htmlFor="time">{ar ? 'الوقت' : 'Time'}</label>
          <select id="time">
            <option>{ar ? 'صباحاً (١٠ - ١٢)' : 'Morning (10-12)'}</option>
            <option>{ar ? 'بعد الضهر (١٢ - ٤)' : 'Afternoon (12-4)'}</option>
            <option>{ar ? 'بالليل (٤ - ٨)' : 'Evening (4-8)'}</option>
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="notes">{ar ? 'أي حاجة نحتاج نعرفها' : 'Anything we should know'}</label>
        <textarea id="notes" rows={3} placeholder={ar ? 'صبغة قديمة، حساسية، عايزة استشارة الأول...' : 'Previous colour, allergies, just want a consultation...'} />
      </div>
      <button className="btn" type="submit">{ar ? 'ابعت طلب الميعاد' : 'Request the appointment'}</button>
      <p className="form-ok" data-show={sent} role="status" style={sent ? { display: 'block' } : undefined}>
        {ar
          ? 'وصل الطلب. بنأكد في نفس اليوم بالتليفون. (نموذج تجريبي، مفيش بيانات اتبعتت.)'
          : 'Request received. We confirm by phone the same day. (Sample form: nothing was sent.)'}
      </p>
      <p className="small muted">
        {ar
          ? 'الصبغة بتحتاج اختبار حساسية قبلها ٤٨ ساعة، بنعمله مجاناً.'
          : 'Colour appointments need a patch test 48 hours ahead. It is free and takes two minutes.'}
      </p>
    </form>
  );
}
