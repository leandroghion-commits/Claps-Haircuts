/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Mail, 
  Instagram, 
  Facebook, 
  Clock, 
  MessageCircle,
  CheckCircle2,
  ChevronRight,
  User,
  Calendar,
  Clock3
} from 'lucide-react';

// --- Constants & Types ---

const COLORS = {
  primary: '#111111',
  secondary: '#888888',
  bgBase: '#FFFFFF',
  bgAlt: '#F5F5F5',
  border: '#E0E0E0'
};

const SERVICES = [
  {
    id: 'degrade-clasico',
    name: 'Degradé Clásico',
    description: 'Fade perfecto de 0 a cualquier largo. Acabado impecable.',
    price: 18000,
    icon: <Scissors className="w-6 h-6" />
  },
  {
    id: 'degrade-barba',
    name: 'Degradé + Barba',
    description: 'Corte completo más perfilado y diseño de barba.',
    price: 27000,
    icon: <Scissors className="w-6 h-6 border-b-2 border-primary pb-1" />
  },
  {
    id: 'corte-tijera',
    name: 'Corte a Tijera',
    description: 'Corte tradicional con acabado profesional a tijera.',
    price: 20000,
    icon: <Scissors className="w-6 h-6 rotate-45" />
  },
  {
    id: 'arreglo-barba',
    name: 'Arreglo de Barba',
    description: 'Definición de líneas y bordes de la barba.',
    price: 12000,
    icon: <User className="w-6 h-6" />
  },
  {
    id: 'diseno-barba',
    name: 'Diseño de Barba',
    description: 'Diseño personalizado de la barba a tu estilo.',
    price: 15000,
    icon: <User className="w-6 h-6 ring-2 ring-primary rounded-full p-0.5" />
  },
  {
    id: 'afeitado-navaja',
    name: 'Afeitado con Navaja',
    description: 'Afeitado clásico con toalla caliente y aceites premium.',
    price: 14000,
    icon: <div className="w-6 h-6 border-2 border-primary rounded-sm bg-primary/10" />
  }
];

const GALLERY = [
  { url: 'https://image.pollinations.ai/prompt/professional%20skin%20fade%20haircut%20close%20up%20black%20and%20white%20photography%20barbershop?width=600&height=800&nologo=true&seed=21', title: 'Skin Fade' },
  { url: 'https://image.pollinations.ai/prompt/mens%20textured%20crop%20haircut%20modern%20barbershop%20clean%20style%20black%20and%20white?width=600&height=800&nologo=true&seed=33', title: 'Textured Crop' },
  { url: 'https://image.pollinations.ai/prompt/beard%20trim%20and%20lineup%20professional%20barber%20black%20and%20white%20portrait?width=600&height=800&nologo=true&seed=45', title: 'Beard Trim' },
  { url: 'https://image.pollinations.ai/prompt/classic%20taper%20fade%20side%20view%20mens%20haircut%20barbershop%20black%20and%20white?width=600&height=800&nologo=true&seed=57', title: 'Classic Taper' },
];

const TIME_SLOTS = ["09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];

// --- Components ---

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Galería', href: '#galeria' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-sm py-3' : 'bg-white/90 backdrop-blur-md py-4'}`}>
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a href="#inicio" className="font-display font-bold text-2xl tracking-tight text-primary uppercase">claps haircuts</a>
        
        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-secondary hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#inicio" className="bg-primary text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:opacity-90 transition-opacity">
            Reservar turno
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white border-t border-border flex flex-col items-center py-8 space-y-6 md:hidden shadow-lg"
          >
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-lg font-medium text-primary" onClick={() => setIsOpen(false)}>
                {link.name}
              </a>
            ))}
            <a href="#inicio" className="bg-primary text-white text-lg font-semibold px-8 py-3 rounded-full" onClick={() => setIsOpen(false)}>
              Reservar turno
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group">
      <AnimatePresence>
        {showTooltip && (
          <motion.div 
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            className="mr-3 bg-white px-3 py-1.5 rounded-lg shadow-md border border-border text-sm font-medium text-primary pointer-events-none"
          >
            Escribinos
          </motion.div>
        )}
      </AnimatePresence>
      <motion.a
        href="https://wa.me/543835550100"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.08 }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-xl focus:outline-none focus:ring-4 focus:ring-primary/20"
      >
        <MessageCircle size={28} />
      </motion.a>
    </div>
  );
}

function Section({ children, className = '', id }: { children: React.ReactNode, className?: string, id?: string }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.1 });
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id={id} 
      ref={ref} 
      className={`${className} transition-all duration-1000 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    >
      {children}
    </section>
  );
}

export default function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    // In a real app, send data to WhatsApp or Backend here
  };

  return (
    <div className="min-h-screen">
      <Nav />
      <FloatingWhatsApp />

      <main>
        {/* --- HERO / BOOKING --- */}
        <Section id="inicio" className="pt-32 pb-20 lg:pt-40 lg:pb-32 px-6 lg:px-10">
          <div className="container mx-auto max-w-7xl">
            <div className="flex flex-col lg:grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
              
              <div className="lg:col-span-3 space-y-12 w-full">
                <div className="space-y-4">
                  <h1 className="font-sans text-5xl lg:text-7xl font-black leading-[0.9] tracking-tighter text-primary uppercase">
                    TU PRÓXIMO <br className="lg:hidden" /> CORTE, <br className="hidden lg:block" /> ACÁ.
                  </h1>
                  <p className="text-secondary text-base lg:text-lg max-w-md">
                    Reservá tu turno online en segundos. <br /> Sin llamadas, sin esperas.
                  </p>
                </div>

                {!formSubmitted ? (
                  <form onSubmit={handleSubmit} className="bg-bgAlt p-6 lg:p-8 rounded-[16px] border border-border space-y-6 max-w-xl">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-1.5 text-left">
                        <label className="text-[11px] font-bold uppercase text-secondary px-1">Nombre completo</label>
                        <div className="relative">
                          <input 
                            type="text" 
                            placeholder="Ej. Juan Pérez" 
                            required 
                            className="w-full px-4 py-2.5 bg-white border border-border rounded-[12px] focus:outline-none focus:border-primary transition-all text-sm"
                          />
                        </div>
                      </div>
                      <div className="space-y-1.5 text-left">
                        <label className="text-[11px] font-bold uppercase text-secondary px-1">WhatsApp</label>
                        <div className="relative">
                          <input 
                            type="tel" 
                            placeholder="+54 9 383..." 
                            required 
                            className="w-full px-4 py-2.5 bg-white border border-border rounded-[12px] focus:outline-none focus:border-primary transition-all text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-[11px] font-bold uppercase text-secondary px-1">Servicio</label>
                      <div className="relative">
                        <select 
                          required 
                          className="w-full px-4 py-2.5 bg-white border border-border rounded-[12px] focus:outline-none focus:border-primary transition-all text-sm appearance-none"
                        >
                          <option value="" disabled selected>Seleccioná un servicio</option>
                          {SERVICES.map(s => <option key={s.id} value={s.id}>{s.name} — ${s.price.toLocaleString()}</option>)}
                        </select>
                        <ChevronRight size={18} className="absolute right-4 top-2.5 text-secondary pointer-events-none rotate-90" />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-left">
                      <label className="text-[11px] font-bold uppercase text-secondary px-1">Fecha y Horario</label>
                      <div className="grid md:grid-cols-2 gap-4">
                        <input 
                          type="date" 
                          required 
                          className="w-full px-4 py-2.5 bg-white border border-border rounded-[12px] focus:outline-none focus:border-primary transition-all text-sm"
                        />
                        <div className="relative">
                          <select 
                            required 
                            className="w-full px-4 py-2.5 bg-white border border-border rounded-[12px] focus:outline-none focus:border-primary transition-all text-sm appearance-none"
                          >
                            <option value="" disabled selected>Eligí el horario</option>
                            {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
                          </select>
                          <ChevronRight size={18} className="absolute right-4 top-2.5 text-secondary pointer-events-none rotate-90" />
                        </div>
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full bg-primary text-white font-bold py-4 rounded-full hover:opacity-90 transition-opacity text-sm tracking-wide uppercase mt-2"
                    >
                      Confirmar turno
                    </button>
                  </form>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-bgAlt p-8 lg:p-10 rounded-[16px] flex flex-col items-center text-center space-y-4 max-w-xl border border-border"
                  >
                    <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mb-2">
                      <CheckCircle2 size={32} />
                    </div>
                    <h3 className="text-xl lg:text-2xl font-bold text-primary">¡Turno solicitado!</h3>
                    <p className="text-secondary text-sm lg:text-base">Te contactamos por WhatsApp para confirmar tu espacio. </p>
                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="text-sm font-semibold text-primary underline underline-offset-4 pt-4"
                    >
                      Hacer otra reserva
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Professional Polish Sidebar-style Column */}
              <div className="lg:col-span-2 w-full space-y-6 flex flex-col">
                <div className="flex-1 bg-white rounded-[16px] border border-border p-6 lg:p-8 space-y-6">
                  <div className="flex justify-between items-end border-b border-border pb-4">
                    <h3 className="font-bold text-sm uppercase tracking-wider">Nuestros Servicios</h3>
                    <a href="#servicios" className="text-[11px] text-secondary underline">Ver todos</a>
                  </div>
                  <div className="space-y-4">
                    {SERVICES.slice(0, 4).map(s => (
                      <div key={s.id} className="flex justify-between items-center py-2 border-b border-bgAlt last:border-0 hover:bg-bgAlt px-2 -mx-2 rounded-lg transition-colors">
                        <div>
                          <div className="font-bold text-sm">{s.name}</div>
                          <div className="text-[10px] text-secondary truncate max-w-[150px]">{s.description}</div>
                        </div>
                        <div className="font-bold text-sm shrink-0 ml-4">${s.price.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 h-48 sm:h-64">
                   <div className="bg-bgAlt rounded-[12px] flex items-center justify-center relative overflow-hidden group">
                    <img src={GALLERY[0].url} className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform group-hover:scale-110" />
                    <span className="text-[9px] font-bold text-secondary z-10 uppercase tracking-widest">FADE LOOK</span>
                   </div>
                   <div className="bg-bgAlt rounded-[12px] flex items-center justify-center relative overflow-hidden group">
                    <img src={GALLERY[2].url} className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform group-hover:scale-110" />
                    <span className="text-[9px] font-bold text-secondary z-10 uppercase tracking-widest">BEARD STYLE</span>
                   </div>
                   <div className="bg-bgAlt rounded-[12px] flex items-center justify-center relative overflow-hidden group">
                    <img src={GALLERY[1].url} className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform group-hover:scale-110" />
                    <span className="text-[9px] font-bold text-secondary z-10 uppercase tracking-widest">SCISSOR CUT</span>
                   </div>
                   <div className="bg-bgAlt rounded-[12px] flex items-center justify-center relative overflow-hidden group">
                    <img src={GALLERY[3].url} className="absolute inset-0 w-full h-full object-cover opacity-20 transition-transform group-hover:scale-110" />
                    <span className="text-[9px] font-bold text-secondary z-10 uppercase tracking-widest">TAPER WORK</span>
                   </div>
                </div>
              </div>

            </div>
          </div>
        </Section>

        {/* --- SERVICES --- */}
        <Section id="servicios" className="bg-bgAlt py-24 px-6">
          <div className="container mx-auto max-w-7xl text-center space-y-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold">LO QUE HACEMOS</h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {SERVICES.map((s) => (
                <div key={s.id} className="bg-white p-10 rounded-[16px] border border-border text-left group hover:border-primary transition-all duration-300">
                  <div className="w-12 h-12 bg-bgAlt rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{s.name}</h3>
                  <p className="text-secondary text-sm leading-relaxed mb-6 h-12">
                    {s.description}
                  </p>
                  <div className="pt-6 border-t border-border flex justify-between items-center">
                    <span className="text-2xl font-bold font-display">${s.price.toLocaleString()}</span>
                    <a href="#inicio" className="text-xs font-bold uppercase tracking-widest text-primary flex items-center hover:translate-x-2 transition-transform">
                      Reservar <ChevronRight size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* --- GALLERY --- */}
        <Section id="galeria" className="py-24 px-6 bg-white">
          <div className="container mx-auto max-w-7xl text-center space-y-16">
            <h2 className="font-display text-4xl lg:text-5xl font-bold">NUESTRO TRABAJO</h2>
            
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {GALLERY.map((img, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-[12px] group">
                  <img 
                    src={img.url} 
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <p className="text-white font-display text-xl font-bold tracking-tight uppercase">
                      {img.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* --- ABOUT --- */}
        <Section id="nosotros" className="py-24 px-6 overflow-hidden">
          <div className="container mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <span className="text-secondary text-xs font-bold tracking-[0.2em] uppercase">
                  Quiénes somos
                </span>
                <h2 className="font-display text-4xl lg:text-6xl font-bold leading-tight">
                  Más que un corte, <br /> una experiencia.
                </h2>
                <p className="text-secondary text-lg leading-relaxed max-w-xl">
                  En Claps creemos que cada cliente merece atención de calidad y un resultado que hable por sí solo. 
                  Somos un equipo de barberos apasionados, con formación continua y un ojo para los detalles que marcan la diferencia.
                  Nuestra barbería es un espacio de encuentro, confianza y transformación.
                </p>
                <div className="pt-4">
                  <a href="#inicio" className="inline-flex items-center space-x-2 font-bold text-primary group">
                    <span>Vení a conocernos</span>
                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "+1.000 clientes", sub: "Satisfechos" },
                  { label: "6 años", sub: "De experiencia" },
                  { label: "3 barberos", sub: "Especializados" },
                  { label: "Lunes a sáb.", sub: "Disponible" },
                ].map((stat, i) => (
                  <div key={i} className="bg-bgAlt p-8 rounded-[16px] text-center flex flex-col justify-center border border-border hover:border-primary transition-colors">
                    <p className="text-xl lg:text-2xl font-bold font-display">{stat.label}</p>
                    <p className="text-secondary text-xs uppercase tracking-widest mt-2">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* --- CONTACT --- */}
        <Section id="contacto" className="bg-bgAlt py-24 px-6">
          <div className="container mx-auto max-w-7xl space-y-16">
            <div className="text-center">
              <h2 className="font-display text-4xl lg:text-5xl font-bold">ENCONTRANOS</h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 lg:p-12 rounded-[16px] border border-border">
              <div className="space-y-10">
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="text-primary mt-1 w-6 h-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">Dirección</h4>
                      <p className="text-secondary">Quesada 2485, Buenos Aires, Argentina</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Phone className="text-primary mt-1 w-6 h-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">Teléfono</h4>
                      <p className="text-secondary">+54 9 383 555-0100</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Clock className="text-primary mt-1 w-6 h-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">Horarios</h4>
                      <p className="text-secondary">Lunes a Viernes 9:00–19:00</p>
                      <p className="text-secondary">Sábados 9:00–14:00</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <Mail className="text-primary mt-1 w-6 h-6 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold text-lg">Email</h4>
                      <p className="text-secondary">claps.haircuts@gmail.com</p>
                    </div>
                  </div>
                </div>

                <div className="flex space-x-4 pt-4 border-t border-border">
                  <a href="#" className="w-12 h-12 bg-bgAlt text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="w-12 h-12 bg-bgAlt text-primary rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                    <Facebook size={20} />
                  </a>
                </div>
              </div>

              <div className="relative rounded-[12px] overflow-hidden bg-bgAlt border border-border min-h-[300px] flex flex-col items-center justify-center group">
                <MapPin size={48} className="text-secondary mb-4 group-hover:scale-125 transition-transform duration-500" />
                <p className="text-secondary font-medium">Quesada 2485, Buenos Aires</p>
                <div className="absolute inset-x-8 bottom-8">
                  <a 
                    href="https://maps.google.com/?q=Quesada+2485,+Buenos+Aires" 
                    target="_blank" 
                    className="w-full block text-center bg-white border border-border py-3 rounded-full text-sm font-bold hover:bg-primary hover:text-white transition-colors"
                  >
                    Ver en Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>

      {/* --- FOOTER --- */}
      <footer className="h-auto lg:h-[200px] border-t border-border bg-bgAlt shrink-0 px-6 lg:px-10 py-12 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="flex flex-col md:flex-row gap-8 md:gap-12 text-center md:text-left">
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-secondary uppercase tracking-widest">Ubicación</div>
            <div className="text-sm font-semibold">Quesada 2485, Buenos Aires</div>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-secondary uppercase tracking-widest">Contacto</div>
            <div className="text-sm font-semibold">+54 9 383 555-0100</div>
          </div>
          <div className="space-y-1">
            <div className="text-[10px] font-bold text-secondary uppercase tracking-widest">Horarios</div>
            <div className="text-sm font-semibold">Lunes a Viernes: 09:00 - 19:00</div>
          </div>
        </div>
        <div className="text-center lg:text-right space-y-2">
          <div className="text-2xl font-black tracking-tighter uppercase italic">claps haircuts</div>
          <div className="text-[10px] text-secondary font-medium tracking-wide">© 2025 CLAPS HAIRCUTS · ALL RIGHTS RESERVED</div>
        </div>
      </footer>
    </div>
  );
}
