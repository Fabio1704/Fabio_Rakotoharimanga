import React from 'react'
import { motion } from 'framer-motion'
import profile from '../assets/profile.png'
import { FaReact, FaJs, FaPython, FaGitAlt, FaGamepad, FaPlane, FaLinkedin, FaGithub, FaTwitter, FaBook, FaBasketballBall } from 'react-icons/fa'
import { SiDjango, SiFigma, SiAdobephotoshop, SiAdobeillustrator, SiCss3, SiPhp, SiDocker } from 'react-icons/si'
import { FiMail, FiPhone, FiGlobe, FiMapPin, FiUser } from 'react-icons/fi'
import { IoGameControllerOutline, IoBookOutline, IoBasketballOutline, IoAirplaneOutline } from 'react-icons/io5'

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
}

function Card({ children, className = "" }) {
  return (
    <motion.div
      variants={item}
      className={`bg-card rounded-3xl p-6 md:p-8 flex flex-col relative overflow-hidden transition-all duration-300 hover:shadow-soft hover:-translate-y-1 border border-[var(--divider)] ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default function BentoGrid({ onContactClick }) {
  return (
    <section id="bento" className="py-12 md:py-20 max-w-6xl mx-auto px-4">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[minmax(120px,auto)]"
      >
        {/* Profile Card */}
        <Card className="col-span-1 md:col-span-1 !p-0 aspect-square overflow-hidden flex items-center justify-center bg-[var(--divider)]">
          <img src={profile} alt="Fabio Rakotoharimanga" className="w-full h-full object-cover object-top" />
        </Card>

        {/* About Card */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-3 justify-center">
          <p className="text-xl md:text-2xl lg:text-3xl font-medium leading-snug">
            Mon nom est <span className="font-bold">Fabio Rakotoharimanga</span>. Je suis passionné par le développement web, la création d'interfaces et la résolution de problèmes. J'aide les équipes à construire des expériences modernes avec React.
          </p>
        </Card>

        {/* Interests */}
        <Card className="col-span-1 md:col-span-3 lg:col-span-4 flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 justify-between">
          <h3 className="text-lg font-bold text-muted">Intérêts</h3>
          <div className="flex flex-wrap gap-4 md:gap-8">
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-full"><IoGameControllerOutline className="text-muted text-lg" /> Gaming</div>
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-full"><IoBookOutline className="text-muted text-lg" /> Lire</div>
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-full"><IoBasketballOutline className="text-muted text-lg" /> Basket</div>
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-full"><IoAirplaneOutline className="text-muted text-lg" /> Voyages</div>
          </div>
        </Card>

        {/* Experience 1 */}
        <Card className="col-span-1 md:col-span-2">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold">Freelance</h3>
              <p className="text-muted">Développeur & Designer</p>
            </div>
            <span className="bg-[var(--divider)] text-muted text-xs px-3 py-1 rounded-full">2021 - Aujourd'hui</span>
          </div>
          <ul className="text-muted space-y-2 mt-4 text-sm list-disc pl-4">
            <li>Création d'identités de marque et d'interfaces web</li>
            <li>Développement full-stack sur mesure</li>
            <li>Collaboration avec des clients internationaux</li>
          </ul>
        </Card>

        {/* Experience 2 placeholder */}
        <Card className="col-span-1 md:col-span-2">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-2xl font-bold">Entreprise XYZ</h3>
              <p className="text-muted">Développeur Web</p>
            </div>
            <span className="bg-[var(--divider)] text-muted text-xs px-3 py-1 rounded-full">2019 - 2021</span>
          </div>
          <ul className="text-muted space-y-2 mt-4 text-sm list-disc pl-4">
            <li>Refonte de l'interface utilisateur avec React</li>
            <li>Optimisation des performances Front-end</li>
            <li>Participation aux réunions de conception</li>
          </ul>
        </Card>

        {/* Tools */}
        <Card className="col-span-1 md:col-span-2">
          <h3 className="text-lg font-bold text-muted mb-6">Outils & Stack</h3>
          <div className="grid grid-cols-4 md:grid-cols-5 gap-4">
            <SiFigma size={32} className="text-[#F24E1E] hover:scale-110 transition-transform" />
            <SiAdobephotoshop size={32} className="text-[#31A8FF] hover:scale-110 transition-transform" />
            <SiAdobeillustrator size={32} className="text-[#FF9A00] hover:scale-110 transition-transform" />
            <FaReact size={32} className="text-[#61DBFB] hover:scale-110 transition-transform" />
            <FaJs size={32} className="text-[#F7DF1E] hover:scale-110 transition-transform" />
            <FaPython size={32} className="text-[#3776AB] hover:scale-110 transition-transform" />
            <SiDjango size={32} className="text-[#092E20] hover:scale-110 transition-transform" />
            <SiPhp size={32} className="text-[#777bb4] hover:scale-110 transition-transform" />
            <FaGitAlt size={32} className="text-[#F05032] hover:scale-110 transition-transform" />
            <SiDocker size={32} className="text-[#0db7ed] hover:scale-110 transition-transform" />
          </div>
        </Card>

        {/* Education */}
        <Card className="col-span-1 md:col-span-2">
          <h3 className="text-lg font-bold text-muted mb-6">Formation</h3>
          <div className="space-y-4">
            <div className="flex justify-between border-b border-[var(--divider)] pb-4">
              <div>
                <h4 className="font-bold">Licence2 Informatique</h4>
                <p className="text-sm text-muted">Université INSI</p>
              </div>
              <span className="text-sm text-muted">2025-2026</span>
            </div>
            <div className="flex justify-between">
              <div>
                <h4 className="font-bold">Anglais - Level 3</h4>
                <p className="text-sm text-muted">CNELA</p>
              </div>
              <span className="text-sm text-muted">2024</span>
            </div>
          </div>
        </Card>

        {/* Languages */}
        <Card className="col-span-1 flex flex-col justify-center">
          <h3 className="text-lg font-bold text-muted mb-6 w-full text-left">Langues</h3>
          <div className="w-full space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold">Français</span>
              </div>
              <div className="w-full bg-[var(--divider)] rounded-full h-2 overflow-hidden">
                <div className="bg-[var(--color-primary)] h-full rounded-full" style={{ width: '95%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-bold">Anglais</span>
              </div>
              <div className="w-full bg-[var(--divider)] rounded-full h-2 overflow-hidden">
                <div className="bg-[var(--color-primary)] h-full rounded-full" style={{ width: '85%' }}></div>
              </div>
            </div>
          </div>
        </Card>

        {/* Portfolio */}
        <Card className="col-span-1 md:col-span-3 flex flex-col md:flex-row items-center justify-between gap-4">
          <h3 className="text-lg font-bold text-muted">Réseaux</h3>
          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-2 bg-[#0077b5] text-white px-5 py-3 rounded-xl hover:opacity-90 transition-opacity">
              <FaLinkedin size={20} /> LinkedIn
            </a>
            <a href="#" className="flex items-center gap-2 bg-[#171515] text-white px-5 py-3 rounded-xl border border-[var(--divider)] hover:bg-[var(--divider)] transition-colors">
              <FaGithub size={20} /> GitHub
            </a>
            <a href="#" className="flex items-center gap-2 bg-[#1DA1F2] text-white px-5 py-3 rounded-xl hover:opacity-90 transition-opacity">
              <FaTwitter size={20} /> Twitter
            </a>
          </div>
        </Card>

        {/* Details Slider / Footer Info Card */}
        <Card className="col-span-1 md:col-span-4 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden">
          <h3 className="text-lg font-bold text-muted hidden md:block w-32">Détails</h3>
          <div className="flex flex-wrap items-center justify-center md:justify-around w-full gap-6 text-sm text-muted">
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-lg">
              <FiUser className="opacity-50" /> 22 ans
            </div>
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-lg">
              <FiGlobe className="opacity-50" /> tahiantsoaFabio17@gmail.com.com
            </div>
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-lg">
              <FiPhone className="opacity-50" /> +261 34 16 678 69
            </div>
            <div className="flex items-center gap-2 bg-[var(--divider)] px-4 py-2 rounded-lg">
              <FiMapPin className="opacity-50" /> Antananarivo, Madagascar           </div>
          </div>
        </Card>

      </motion.div>
    </section>
  )
}
