import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedinIn, FaGithub, FaTwitter, FaReact, FaPython, FaGitAlt, FaVuejs } from 'react-icons/fa';
import { SiDjango, SiTailwindcss, SiDocker, SiFlutter, SiPostgresql, SiGodotengine } from 'react-icons/si';
import { FiSend, FiMessageSquare, FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';

export default function RetroContact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });
  const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;
  const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || 'https://formspree.io/f/xkgdbyzn';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatusMessage({ text: 'Merci de renseigner tous les champs.', type: 'error' });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setStatusMessage({ text: 'Merci de saisir une adresse email valide.', type: 'error' });
      return;
    }

    setLoading(true);
    setStatusMessage({ text: '', type: '' });

    try {
      let res;
      let data;

      if (WEB3FORMS_KEY) {
        res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: form.name.trim(),
            email: form.email.trim(),
            replyto: form.email.trim(),
            subject: `Nouveau message de ${form.name.trim()} depuis votre portfolio`,
            message: form.message.trim()
          })
        });
        data = await res.json().catch(() => null);
        if (res.ok && data?.success) {
          setStatusMessage({ text: 'Votre message a bien été envoyé ! Je vous répondrai très rapidement.', type: 'success' });
          setForm({ name: '', email: '', message: '' });
        } else {
          throw new Error(data?.message || "Erreur lors de l'envoi");
        }
      } else {
        res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            _replyto: form.email.trim(),
            message: form.message.trim(),
            _subject: `Nouveau message de ${form.name.trim()} depuis votre portfolio`
          })
        });

        data = await res.json().catch(() => null);

        if (res.ok) {
          setStatusMessage({ text: 'Votre message a bien été envoyé ! Je vous répondrai très rapidement.', type: 'success' });
          setForm({ name: '', email: '', message: '' });
        } else {
          throw new Error(data?.error || "Erreur lors de l'envoi");
        }
      }
    } catch (err) {
      console.error(err);
      // Fallback automatique: ouvrir le client mail
      window.location.href = `mailto:tahiantsoaFabio17@gmail.com?subject=${encodeURIComponent(
        'Contact Portfolio - ' + form.name
      )}&body=${encodeURIComponent(form.message + '\n\n--\n' + form.name + ' (' + form.email + ')')}`;
      setStatusMessage({ text: 'Client mail ouvert pour envoyer votre message directement.', type: 'success' });
    } finally {
      setLoading(false);
    }
  };

  const techBadges = [
    { name: 'React', icon: <FaReact />, bg: 'bg-[#bae6fd] text-[#0369a1]' },
    { name: 'Django', icon: <SiDjango />, bg: 'bg-[#bbf7d0] text-[#14532d]' },
    { name: 'Python', icon: <FaPython />, bg: 'bg-[#fef08a] text-[#854d0e]' },
    { name: 'Vue.js', icon: <FaVuejs />, bg: 'bg-[#bbf7d0] text-[#166534]' },
    { name: 'Flutter', icon: <SiFlutter />, bg: 'bg-[#bae6fd] text-[#0284c7]' },
    { name: 'Tailwind', icon: <SiTailwindcss />, bg: 'bg-[#c7d2fe] text-[#3730a3]' },
    { name: 'Docker', icon: <SiDocker />, bg: 'bg-[#fed7aa] text-[#9a3412]' },
    { name: 'PostgreSQL', icon: <SiPostgresql />, bg: 'bg-[#dbeafe] text-[#1e40af]' },
    { name: 'Git', icon: <FaGitAlt />, bg: 'bg-[#fecdd3] text-[#9f1239]' },
    { name: 'Godot Engine', icon: <SiGodotengine />, bg: 'bg-[#e0e7ff] text-[#312e81]' },
  ];

  return (
    <section id="contact" className="py-12 sm:py-16 md:py-24 max-w-6xl mx-auto px-4 relative overflow-x-clip">
      
      {/* Top: Technologies maîtrisées with staggered entrance */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-16"
      >
        <span className="font-handwriting text-base sm:text-lg text-[#94a3b8] block mb-2 sm:mb-3">
          technologies & compétences
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 max-w-3xl mx-auto">
          {techBadges.map((badge, idx) => (
            <motion.span
              key={badge.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ scale: 1.12, y: -3, rotate: (idx % 2 === 0 ? 3 : -3) }}
              className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider shadow-sticker flex items-center gap-1.5 cursor-pointer transition-shadow ${badge.bg}`}
            >
              <span className="shrink-0">{badge.icon}</span>
              <span>{badge.name}</span>
            </motion.span>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        
        {/* Left Column: DISCUTONS */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4 sm:space-y-6"
        >
          {/* Retro Stamp Icon */}
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 6 }}
            transition={{ type: 'spring', stiffness: 350, damping: 20 }}
            className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-[#38bdf8] border-4 border-[#0b0f19] shadow-polaroid flex items-center justify-center text-[#0b0f19] cursor-pointer"
          >
            <FiMessageSquare className="text-3xl sm:text-4xl" />
          </motion.div>

          {/* Title */}
          <h2 className="font-pixel text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-wide">
            DISCUTONS
          </h2>

          <p className="font-sans text-xs sm:text-base md:text-lg text-[#cbd5e1] leading-relaxed max-w-md">
            Un projet, un problème complexe ou simplement envie d'échanger ? Envoyez-moi un message, je réponds à chacun avec attention.
          </p>

          <div className="space-y-2 text-[11px] sm:text-xs font-code w-full max-w-sm mx-auto lg:mx-0 text-left">
            <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 bg-[#111726] px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-[#1f293d] text-[#38bdf8] shadow-sm break-all sm:break-normal">
              <FiMail className="text-sm shrink-0" />
              <span>tahiantsoaFabio17@gmail.com</span>
            </motion.div>
            <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 bg-[#111726] px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-[#1f293d] text-[#94a3b8] shadow-sm">
              <FiPhone className="text-sm shrink-0" />
              <span>034 16 678 69</span>
            </motion.div>
            <motion.div whileHover={{ x: 4 }} className="flex items-center gap-2 bg-[#111726] px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg border border-[#1f293d] text-[#94a3b8] shadow-sm">
              <FiMapPin className="text-sm shrink-0" />
              <span>247AA Ankadikely Ilafy, Antananarivo</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column: Contact Sticky Note Card & Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative w-full"
        >
          {/* Handwritten "envoyez un mot" */}
          <div className="text-center mb-1.5 sm:mb-2">
            <span className="font-handwriting text-xl sm:text-2xl text-[#fef08a] -rotate-3 inline-block">
              envoyez un mot
            </span>
          </div>

          {/* Framed Header "CONTACT" with hover spring */}
          <div className="flex justify-center mb-4 sm:mb-6">
            <motion.div 
              whileHover={{ scale: 1.05, y: -2 }}
              className="bg-[#111726] border-2 border-white px-6 sm:px-8 py-1.5 sm:py-2 rounded font-pixel text-lg sm:text-2xl font-black tracking-widest text-white shadow-[3px_3px_0px_0px_#ffffff] sm:shadow-[4px_4px_0px_0px_#ffffff] cursor-default"
            >
              CONTACT
            </motion.div>
          </div>

          {/* Yellow/Cream Sticky Note Form Paper */}
          <motion.div 
            whileHover={{ y: -3 }}
            transition={{ duration: 0.3 }}
            className="relative bg-[#fef9c3] text-[#1c1917] rounded-xl p-4 sm:p-6 md:p-8 shadow-2xl border-2 border-[#fef08a] max-w-xl mx-auto w-full"
          >
            {/* Scotch tape top */}
            <div className="scotch-tape scotch-tape-blue -top-3 left-1/2 -translate-x-1/2 rotate-2" />

            <p className="font-pixel text-[10px] sm:text-[11px] leading-relaxed tracking-wider mb-4 sm:mb-6 text-[#713f12] uppercase font-bold">
              Un projet, un défi technique ou une opportunité ? Parlons-en.
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4 font-sans">
              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#713f12] mb-1">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Votre nom"
                  className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded bg-white/90 border border-[#fde047] text-[#1c1917] placeholder-[#a16207]/60 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#eab308] transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#713f12] mb-1">
                  Adresse email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="votre@email.com"
                  className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded bg-white/90 border border-[#fde047] text-[#1c1917] placeholder-[#a16207]/60 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#eab308] transition-all"
                />
              </div>

              <div>
                <label className="block text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#713f12] mb-1">
                  Votre message
                </label>
                <textarea
                  rows="4"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Décrivez votre projet ou dites simplement bonjour..."
                  className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 rounded bg-white/90 border border-[#fde047] text-[#1c1917] placeholder-[#a16207]/60 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#eab308] transition-all resize-none"
                />
              </div>

              <AnimatePresence>
                {statusMessage.text && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`p-2.5 rounded text-xs font-bold ${
                      statusMessage.type === 'success' ? 'bg-[#bbf7d0] text-[#14532d]' : 'bg-[#fecdd3] text-[#881337]'
                    }`}
                  >
                    {statusMessage.text}
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98, y: 1 }}
                type="submit"
                disabled={loading}
                className="w-full py-2.5 sm:py-3 bg-[#0b0f19] hover:bg-[#1e293b] text-white font-pixel text-[11px] sm:text-xs tracking-widest uppercase rounded shadow-[3px_3px_0px_0px_#713f12] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <FiSend />
                <span>{loading ? 'ENVOI EN COURS...' : 'ENVOYER LE MESSAGE'}</span>
              </motion.button>
            </form>

            {/* Sub-note and Social Pills */}
            <div className="mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-[#fde047] text-center">
              <span className="font-handwriting text-sm sm:text-base text-[#854d0e] block mb-2 sm:mb-3">
                ~ Ouvert à de nouvelles opportunités et collaborations ~
              </span>

              <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 sm:px-3 py-1 rounded bg-[#0b0f19] text-white text-[9px] sm:text-[10px] font-pixel hover:bg-[#0077b5] transition-colors"
                >
                  LINKEDIN
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://github.com/Fabio1704"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 sm:px-3 py-1 rounded bg-[#0b0f19] text-white text-[9px] sm:text-[10px] font-pixel hover:bg-neutral-800 transition-colors"
                >
                  GITHUB
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href="https://fabio-rakotoharimanga.vercel.app"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 sm:px-3 py-1 rounded bg-[#0b0f19] text-white text-[9px] sm:text-[10px] font-pixel hover:bg-[#38bdf8] hover:text-[#0b0f19] transition-colors"
                >
                  PORTFOLIO
                </motion.a>
              </div>
            </div>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}
