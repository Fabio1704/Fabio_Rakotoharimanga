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
          setStatus({ text: 'Message transmis. Réponse rapide garantie.', type: 'success' });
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
          setStatus({ text: 'Message transmis. Réponse rapide garantie.', type: 'success' });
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
    <div className="hub-glass-deep p-4 sm:p-6 shadow-[0_24px_60px_rgba(2,10,25,0.8)] pointer-events-auto">
      {/* Direct contacts + CV hairline header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-[#d5e0ff]/15">
        <div className="space-y-1 text-[11px] font-code text-[#d5e0ff]/80">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-2 hover:text-white transition-colors break-all"
          >
            <FiMail className="text-[#d5e0ff] shrink-0" />
            <span>{CONTACT_INFO.email}</span>
          </a>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[#d5e0ff]/60">
            <span className="flex items-center gap-1.5">
              <FiPhone className="shrink-0" />
              {CONTACT_INFO.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <FiMapPin className="shrink-0" />
              {CONTACT_INFO.location}
            </span>
          </div>
        </div>

        <a
          href={CONTACT_INFO.cvUrl}
          download={CONTACT_INFO.cvFilename}
          className="hub-solid-dark inline-flex items-center gap-2 px-3.5 py-2 font-code text-[11px] uppercase tracking-[0.14em] shrink-0"
        >
          <FiDownload className="text-xs" />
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
            placeholder="NOM COMPLET"
            aria-label="Votre nom"
            className="w-full px-3.5 py-2.5 bg-[#d5e0ff]/[0.04] border border-[#d5e0ff]/15 text-[#d5e0ff] placeholder-[#d5e0ff]/35 font-code text-base sm:text-xs tracking-wider focus:outline-none focus:border-[#d5e0ff]/55 transition-colors"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="VOTRE@EMAIL.COM"
            aria-label="Adresse e-mail"
            className="w-full px-3.5 py-2.5 bg-[#d5e0ff]/[0.04] border border-[#d5e0ff]/15 text-[#d5e0ff] placeholder-[#d5e0ff]/35 font-code text-base sm:text-xs tracking-wider focus:outline-none focus:border-[#d5e0ff]/55 transition-colors"
          />
        </div>

        <textarea
          rows={compact ? 2 : 3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="DÉCRIVEZ VOTRE PROJET OU OPPORTUNITÉ..."
          aria-label="Votre message"
          className="w-full px-3.5 py-2.5 bg-[#d5e0ff]/[0.04] border border-[#d5e0ff]/15 text-[#d5e0ff] placeholder-[#d5e0ff]/35 font-code text-base sm:text-xs tracking-wider focus:outline-none focus:border-[#d5e0ff]/55 transition-colors resize-none"
        />

        {status.text && (
          <div
            className={`flex items-center gap-2 px-3 py-2 text-xs font-code border ${
              status.type === 'success'
                ? 'bg-[#d5e0ff]/10 text-[#d5e0ff] border-[#d5e0ff]/35'
                : 'bg-rose-500/10 text-rose-200 border-rose-400/35'
            }`}
          >
            {status.type === 'success' ? <FiCheckCircle className="shrink-0" /> : <FiAlertCircle className="shrink-0" />}
            <span>{status.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="hub-solid-light w-full py-2.5 sm:py-3 font-code text-xs font-semibold tracking-[0.18em] uppercase disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
        >
          <FiSend className="text-xs" />
          <span>{loading ? 'TRANSMISSION...' : 'ENVOYER LE MESSAGE'}</span>
        </button>
      </form>
    </div>
  );
}
