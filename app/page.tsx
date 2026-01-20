import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { SegmentSelector } from '@/components/sections/SegmentSelector';
import { AppDownloadCTA } from '@/components/ui/AppDownloadCTA';
import { generateMetadata as generateMeta } from '@/lib/seo';

/**
 * Home Page (Router Home)
 *
 * Structure:
 * 1. Hero: Segment selector + dominant "Activar convenio" CTA
 * 2. What is Alfred + value props
 * 3. Social proof (logos placeholders)
 * 4. Services highlights
 * 5. FAQs
 * 6. Final CTA
 */

export const metadata = generateMeta({
  title: 'Alfred - Tu carro, resuelto en un solo lugar',
  description:
    'Alfred es tu aliado para el mantenimiento y gestión de vehículos. Personas, flotas, talleres - todo en un solo lugar. Activa tu convenio hoy.',
  path: '/',
});

// Social proof logos (placeholders)
const socialProofLogos = [
  { name: 'Mapfre', placeholder: true },
  { name: 'Zurich', placeholder: true },
  { name: 'Itaú', placeholder: true },
  { name: 'Cliente 4', placeholder: true },
  { name: 'Cliente 5', placeholder: true },
];

// Value propositions
const valueProps = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Proveedores verificados',
    description: 'Red de talleres y servicios con garantía y respaldo.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Ahorra tiempo',
    description: 'Solicita servicios, agenda citas y gestiona todo desde la app.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Precios transparentes',
    description: 'Cotiza antes de pagar. Sin sorpresas, sin costos ocultos.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    title: 'Soporte siempre',
    description: 'Equipo listo para ayudarte cuando lo necesites.',
  },
];

// Services highlights
const servicesHighlights = [
  { name: 'Cambio de aceite', href: '/servicios/cambio-de-aceite', emoji: '🛢️' },
  { name: 'Lavado', href: '/servicios/lavado', emoji: '🚿' },
  { name: 'Llantas', href: '/servicios/cambio-de-llantas', emoji: '🛞' },
  { name: 'Grúas', href: '/servicios/gruas', emoji: '🚛' },
  { name: 'Mecánica', href: '/servicios/mecanica-correctiva', emoji: '🔧' },
  { name: 'SOAT', href: '/servicios/soat', emoji: '📋' },
];

// FAQs
const faqs = [
  {
    question: '¿Qué es Alfred?',
    answer:
      'Alfred es una plataforma que conecta a dueños de vehículos con una red de talleres y proveedores verificados. Ofrecemos servicios de mantenimiento, gestión de flotas, y beneficios exclusivos a través de convenios con aseguradoras.',
  },
  {
    question: '¿Cómo activo mi convenio?',
    answer:
      'Descarga la app, regístrate con tu correo, registra tu vehículo (solo necesitas la placa), y activa tu convenio en la sección Prime. En minutos tendrás acceso a todos los beneficios.',
  },
  {
    question: '¿En qué ciudades está disponible Alfred?',
    answer:
      'Actualmente operamos en las principales ciudades de Colombia: Bogotá, Medellín, Cali, Barranquilla, y más. Pronto estaremos en México.',
  },
  {
    question: '¿Puedo usar Alfred sin convenio?',
    answer:
      '¡Claro! Puedes usar Alfred sin convenio y acceder a nuestra red de proveedores. Los convenios te dan beneficios adicionales como descuentos y servicios incluidos.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative py-16 md:py-24 lg:py-32 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-navy-radial pointer-events-none" />

        {/* Content */}
        <div className="container-lg relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-12">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white/70 mb-6">
              <span className="w-2 h-2 rounded-full bg-[var(--color-lime)] animate-pulse" />
              Disponible en Colombia
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Tu carro,{' '}
              <span className="text-gradient-lime">resuelto</span>{' '}
              en un solo lugar
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Mantenimiento, convenios, flotas y más. Alfred conecta todo lo que
              tu vehículo necesita en una sola plataforma.
            </p>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
              <Link href="/personas/convenios">
                <Button variant="primary" size="lg" className="animate-pulse-glow">
                  Activar convenio
                </Button>
              </Link>
              <AppDownloadCTA variant="hero" location="hero" />
            </div>
          </div>

          {/* Segment Selector */}
          <div className="max-w-5xl mx-auto">
            <p className="text-center text-white/50 text-sm mb-6">
              ¿Qué describe mejor tu situación?
            </p>
            <SegmentSelector />
          </div>
        </div>
      </section>

      {/* ==================== WHAT IS ALFRED ==================== */}
      <section className="py-16 md:py-24 bg-[var(--color-navy)]">
        <div className="container-lg">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              ¿Qué es Alfred?
            </h2>
            <p className="text-white/60 text-lg">
              Somos el aliado de mantenimiento vehicular para personas y empresas.
              Conectamos tecnología, proveedores de confianza y beneficios exclusivos.
            </p>
          </div>

          {/* Value Props Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((prop, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-[var(--color-lime)]/20 text-[var(--color-lime)] mb-4">
                  {prop.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{prop.title}</h3>
                <p className="text-white/60 text-sm">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SOCIAL PROOF ==================== */}
      <section className="py-12 md:py-16 border-y border-white/10">
        <div className="container-lg">
          <p className="text-center text-white/40 text-sm mb-8">
            Empresas que confían en Alfred
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {socialProofLogos.map((logo, index) => (
              <div
                key={index}
                className="w-24 h-12 flex items-center justify-center rounded bg-white/5 text-white/30 text-xs"
              >
                {/* TODO: Replace with actual logos - see docs/SETUP.md */}
                {logo.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== SERVICES HIGHLIGHTS ==================== */}
      <section className="py-16 md:py-24">
        <div className="container-lg">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Servicios populares
            </h2>
            <p className="text-white/60">
              Desde cambio de aceite hasta grúas. Todo lo que tu carro necesita.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {servicesHighlights.map((service) => (
              <Link
                key={service.href}
                href={service.href}
                className="group p-4 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 hover:border-white/20 transition-all"
              >
                <span className="text-3xl mb-2 block group-hover:scale-110 transition-transform">
                  {service.emoji}
                </span>
                <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                  {service.name}
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/servicios">
              <Button variant="outline">Ver todos los servicios</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ==================== FAQs ==================== */}
      <section className="py-16 md:py-24 bg-[var(--color-navy)]">
        <div className="container-lg">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white text-center mb-12">
              Preguntas frecuentes
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <details
                  key={index}
                  className="group p-6 rounded-xl bg-white/5 border border-white/10"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="text-lg font-semibold text-white pr-4">
                      {faq.question}
                    </h3>
                    <svg
                      className="w-5 h-5 text-white/60 transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </summary>
                  <p className="mt-4 text-white/60 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FINAL CTA ==================== */}
      <section className="py-16 md:py-24">
        <div className="container-lg">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              ¿Listo para empezar?
            </h2>
            <p className="text-white/60 text-lg mb-8">
              Descarga la app y activa tu convenio en minutos. Tu carro te lo
              agradecerá.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/personas/convenios">
                <Button variant="primary" size="lg">
                  Activar convenio
                </Button>
              </Link>
              <Link href="/empresas">
                <Button variant="outline" size="lg">
                  Soy empresa
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
