import React, { useState } from 'react';
import { FiSend, FiDownload, FiMail, FiPhone, FiMapPin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { CV_PROFILE } from '../data/cvCityData';

export default function ContactFormCard() {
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
      window.location.href = `mailto:${CV_PROFILE.email}?subject=${encodeURIComponent(
        'Contact Portfolio - ' + form.name
      )}&body=${encodeURIComponent(form.message + '\n\n--\n' + form.name + ' (' + form.email + ')')}`;
      setStatus({ text: 'Client mail ouvert pour envoyer votre message directement.', type: 'success' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1.5 text-sm text-[#fff6ee]/90 pb-3 border-b border-[#ffb36b]/20">
        <a
          href={`mailto:${CV_PROFILE.email}`}
          className="flex items-center gap-2 text-[#ffb36b] hover:underline font-medium break-all"
        >
          <FiMail className="shrink-0" />
          <span>{CV_PROFILE.email}</span>
        </a>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#fff6ee]/75">
          <span className="flex items-center gap-1.5">
            <FiPhone className="text-[#ffb36b] shrink-0" />
            {CV_PROFILE.phone}
          </span>
          <span className="flex items-center gap-1.5">
            <FiMapPin className="text-[#ffb36b] shrink-0" />
            {CV_PROFILE.address}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Votre nom"
            aria-label="Votre nom"
            className="w-full px-3 py-2 rounded-xl bg-[#161028]/70 border border-[#ffb36b]/25 text-[#fff6ee] placeholder-[#fff6ee]/45 text-base sm:text-sm focus:outline-none focus:border-[#ffb36b] transition-colors"
          />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="votre@email.com"
            aria-label="Adresse e-mail"
            className="w-full px-3 py-2 rounded-xl bg-[#161028]/70 border border-[#ffb36b]/25 text-[#fff6ee] placeholder-[#fff6ee]/45 text-base sm:text-sm focus:outline-none focus:border-[#ffb36b] transition-colors"
          />
        </div>

        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Votre message..."
          aria-label="Votre message"
          className="w-full px-3 py-2 rounded-xl bg-[#161028]/70 border border-[#ffb36b]/25 text-[#fff6ee] placeholder-[#fff6ee]/45 text-base sm:text-sm focus:outline-none focus:border-[#ffb36b] transition-colors resize-none"
        />

        {status.text && (
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium ${
              status.type === 'success'
                ? 'bg-[#56d6a0]/15 text-[#86efac] border border-[#56d6a0]/35'
                : 'bg-rose-500/15 text-rose-200 border border-rose-400/35'
            }`}
          >
            {status.type === 'success' ? <FiCheckCircle className="shrink-0" /> : <FiAlertCircle className="shrink-0" />}
            <span>{status.text}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 py-2.5 px-4 rounded-xl bg-[#ffb36b] hover:bg-[#ffc68f] text-[#201836] font-bold text-sm transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <FiSend className="text-sm" />
            <span>{loading ? 'Envoi...' : 'Envoyer'}</span>
          </button>

          <a
            href={CV_PROFILE.cvUrl}
            download={CV_PROFILE.cvFilename}
            className="py-2.5 px-4 rounded-xl border border-[#ffb36b] text-[#ffb36b] hover:bg-[#ffb36b]/15 font-semibold text-sm transition-colors inline-flex items-center justify-center gap-2"
          >
            <FiDownload className="text-sm" />
            <span>Télécharger CV</span>
          </a>
        </div>
      </form>
    </div>
  );
}
