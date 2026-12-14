import React, { useState } from 'react';
import { FiSend, FiDownload, FiMail, FiPhone, FiMapPin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { CONTACT_INFO } from '../data/portfolioChapters';

export default function ContactFormCard({ compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ text: '', type: '' });

  const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
  const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xkgdbyzn';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ text: 'Merci de renseigner tous les champs.', type: 'error' });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setStatus({ text: 'Merci de saisir une adresse e-mail valide.', type: 'error' });
      return;
    }

    setLoading(true);
    setStatus({ text: '', type: '' });

    try {
      let res;
      let data;

      if (WEB3FORMS_KEY) {
        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: form.name.trim(),
            email: form.email.trim(),
            replyto: form.email.trim(),
            subject: `Nouveau message de ${form.name.trim()} depuis votre portfolio`,
            message: form.message.trim(),
          }),
        });
        data = await res.json().catch(() => null);
        if (res.ok && data?.success) {
          setStatus({ text: 'Message envoyé ! Je vous répondrai rapidement.', type: 'success' });
          setForm({ name: '', email: '', message: '' });
        } else {
          throw new Error(data?.message || "Erreur lors de l'envoi");
        }
      } else {
        res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            _replyto: form.email.trim(),
            message: form.message.trim(),
            _subject: `Nouveau message de ${form.name.trim()} depuis votre portfolio`,
          }),
        });
        data = await res.json().catch(() => null);
        if (res.ok) {
          setStatus({ text: 'Message envoyé ! Je vous répondrai rapidement.', type: 'success' });
          setForm({ name: '', email: '', message: '' });
        } else {
          throw new Error(data?.error || "Erreur lors de l'envoi");
        }
      }
    } catch (err) {
      console.error(err);
      window.location.href = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        'Contact Portfolio - ' + form.name
      )}&body=${encodeURIComponent(form.message + '\n\n--\n' + form.name + ' (' + form.email + ')')}`;
      setStatus({ text: 'Client mail ouvert pour envoyer votre message directement.', type: 'success' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0a0f1d]/85 backdrop-blur-xl border border-white/10 rounded-2xl p-4 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.65)] pointer-events-auto">
      {/* Direct quick contacts + CV */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
        <div className="space-y-1 text-xs font-code text-slate-300">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-2 hover:text-[#38bdf8] transition-colors break-all"
          >
            <FiMail className="text-[#38bdf8] shrink-0" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400">
            <span className="flex items-center gap-1.5">
              <FiPhone className="text-[#10b981] shrink-0" />
              {CONTACT_INFO.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <FiMapPin className="text-[#f59e0b] shrink-0" />
              {CONTACT_INFO.location}
            </span>
          </div>
        </div>

        <a
          href={CONTACT_INFO.cvUrl}
          download={CONTACT_INFO.cvFilename}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#10b981]/15 hover:bg-[#10b981]/25 text-[#34d399] border border-[#10b981]/40 font-code text-xs font-medium transition-colors shrink-0"
        >
          <FiDownload className="text-sm" />
          <span>Télécharger CV</span>
        </a>
      </div>

      {/* Contact form */}
      <form onSubmit={handleSubmit} className={compact ? 'space-y-2.5' : 'space-y-3.5'}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Votre nom"
            aria-label="Votre nom"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-[#38bdf8]/60 transition-colors"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="votre@email.com"
            aria-label="Adresse e-mail"
            className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-[#38bdf8]/60 transition-colors"
          />
        </div>

        <textarea
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Parlez-moi de votre projet ou opportunité..."
          aria-label="Votre message"
          className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 text-base sm:text-sm focus:outline-none focus:border-[#38bdf8]/60 transition-colors resize-none"
        />

        {status.text && (
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${
              status.type === 'success'
                ? 'bg-[#10b981]/15 text-[#34d399] border border-[#10b981]/30'
                : 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
            }`}
          >
            {status.type === 'success' ? <FiCheckCircle className="shrink-0" /> : <FiAlertCircle className="shrink-0" />}
            <span>{status.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 sm:py-3 rounded-lg bg-white text-[#060911] hover:bg-[#e2e8f0] disabled:opacity-60 font-code text-xs font-semibold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <FiSend className="text-sm" />
          <span>{loading ? 'Envoi en cours...' : 'Envoyer le message'}</span>
        </button>
      </form>
    </div>
  );
}
