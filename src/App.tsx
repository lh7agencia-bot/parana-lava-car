import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  MapPin,
  Menu,
  Navigation,
  Phone,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import DetailingStudio3D from './components/DetailingStudio3D';
import FaqAccordion from './components/FaqAccordion';
import PhotoGallery from './components/PhotoGallery';
import ResilientImage from './components/ResilientImage';
import RevealSection from './components/RevealSection';
import FloatingWhatsAppButton, { WhatsAppIcon } from './components/WhatsAppButton';
import {
  buildWhatsAppLink,
  BUSINESS_INFO,
  FAQ_ITEMS,
  REAL_GALLERY_PHOTOS,
  SERVICES,
  TESTIMONIALS,
} from './data/businessData';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const heroPhoto = REAL_GALLERY_PHOTOS[0];

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1A1D23]">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-white/95 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#0B3D91] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D91] rounded"
          >
            {BUSINESS_INFO.shortName}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A4A4A]"
          >
            <a
              href="#estudio-3d"
              className="hover:text-[#0B3D91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Estúdio 3D
            </a>
            <a
              href="#servicos"
              className="hover:text-[#0B3D91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Serviços
            </a>
            <a
              href="#galeria"
              className="hover:text-[#0B3D91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Galeria
            </a>
            <a
              href="#depoimentos"
              className="hover:text-[#0B3D91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Avaliações
            </a>
            <a
              href="#faq"
              className="hover:text-[#0B3D91] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Dúvidas
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#0B3D91] hover:bg-[#082E6E] rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D91] focus-visible:ring-offset-2"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Agendar Horário</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#4A4A4A] hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu móvel"
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-1"
          >
            {[
              { href: '#estudio-3d', label: 'Estúdio 3D' },
              { href: '#servicos', label: 'Nossos Serviços' },
              { href: '#galeria', label: 'Galeria' },
              { href: '#depoimentos', label: 'Avaliações' },
              { href: '#faq', label: 'Dúvidas' },
              { href: '#contato', label: 'Localização' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="px-3 py-3 text-base font-medium text-[#1A1D23] hover:bg-slate-50 hover:text-[#0B3D91] rounded-lg min-h-[44px] flex items-center"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-[#0B3D91] hover:bg-[#082E6E] rounded-lg min-h-[44px]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>Agendar pelo WhatsApp</span>
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section
          id="inicio"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Hero Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center py-2 sm:py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#4A4A4A]">
                <span>{BUSINESS_INFO.niche}</span>
                <span aria-hidden="true">·</span>
                <span>São Cristóvão, Cascavel - PR</span>
              </div>

              <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-[#0B3D91] leading-[1.08]">
                {BUSINESS_INFO.name}
              </h1>

              <p className="mt-4 text-xl sm:text-2xl font-display font-semibold text-[#1A1D23]">
                {BUSINESS_INFO.slogan}.
              </p>

              <p className="mt-4 text-base sm:text-lg text-[#4A4A4A] leading-relaxed max-w-xl">
                Cuidado técnico para proteger o verniz, valorizar a pintura e
                manter o interior limpo com produtos profissionais de pH
                balanceado e acabamento de alto padrão.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={BUSINESS_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0B3D91] hover:bg-[#082E6E] rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3D91] focus-visible:ring-offset-2"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  <span>Agendar pelo WhatsApp</span>
                </a>

                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#4A4A4A] hover:text-[#0B3D91] bg-white border border-slate-300 hover:border-[#0B3D91] rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                >
                  <span>Ver Nossos Serviços</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hero Real Business Photo */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[320px] sm:min-h-[420px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-900">
                <ResilientImage
                  src={heroPhoto.url}
                  alt="Paraná Lava Car & Estética Automotiva em Cascavel - PR"
                  fallbackTitle={BUSINESS_INFO.name}
                  loading="eager"
                  className="w-full h-full lg:h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#06142E]/85 via-[#06142E]/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-xs font-medium text-slate-200">
                      Atendimento presencial em Cascavel
                    </p>
                    <p className="text-sm sm:text-base font-semibold mt-0.5">
                      {BUSINESS_INFO.street}
                    </p>
                  </div>
                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0B3D91] hover:bg-[#1450B5] px-3.5 py-2 rounded-lg whitespace-nowrap shrink-0 self-start sm:self-auto transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ver no Mapa</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Structured Quick Info Strip below Hero Split */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-2xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
            <div className="p-5">
              <p className="text-xs font-medium text-[#4A4A4A]">Endereço</p>
              <p className="mt-1 text-sm font-semibold text-[#1A1D23]">
                {BUSINESS_INFO.street}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-[#4A4A4A]">Cidade &amp; CEP</p>
              <p className="mt-1 text-sm font-semibold text-[#1A1D23] font-mono tabular-nums">
                {BUSINESS_INFO.cityStateZip}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-[#4A4A4A]">
                Telefone / WhatsApp
              </p>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-block text-sm font-semibold text-[#0B3D91] hover:underline font-mono tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-[#4A4A4A]">Especialidade</p>
              <p className="mt-1 text-sm font-semibold text-[#1A1D23]">
                Limpeza Técnica &amp; Estética
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Three.js 3D Detailing Studio */}
        <section
          id="estudio-3d"
          className="py-16 sm:py-20 bg-[#06142E] text-white border-t border-[#162B52]"
        >
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#7FB0FF]">
                  Simulador 3D de Estética Automotiva
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  Compare o brilho e o efeito hidrofóbico em 360°
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-300 max-w-md">
                Alterne entre limpeza neutra, cera de carnaúba, polimento
                técnico e vitrificação 9H para visualizar como o verniz reage à
                iluminação do estúdio.
              </p>
            </div>

            <DetailingStudio3D />
          </RevealSection>
        </section>

        {/* Nossos Serviços (Diretamente antes da Galeria) */}
        <section
          id="servicos"
          className="py-16 sm:py-20 border-t border-slate-200 bg-white"
        >
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#0B3D91]">
                  Planos de Atendimento
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#1A1D23]">
                  Nossos Serviços
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#4A4A4A] max-w-md">
                Escolha o nível de cuidado ideal para o seu veículo: da limpeza
                do dia a dia à estética automotiva de alto padrão.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {SERVICES.map((service, index) => (
                <RevealSection
                  key={service.number}
                  delayMs={index * 80}
                  className="flex"
                >
                  <article
                    className={`flex flex-col justify-between w-full rounded-2xl border p-6 sm:p-8 transition-colors ${
                      service.featured
                        ? 'border-[#0B3D91]/35 bg-[#EEF4FC]/60 hover:border-[#0B3D91]'
                        : 'border-slate-200 bg-[#F8FAFC] hover:border-[#0B3D91]/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3 text-xs text-[#4A4A4A]">
                        <span className="font-mono font-semibold text-[#0B3D91] tabular-nums">
                          {service.number}
                        </span>
                        <span>{service.tag}</span>
                      </div>

                      <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#1A1D23]">
                        {service.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#4A4A4A] leading-relaxed">
                        {service.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#1A1D23]"
                          >
                            <Check
                              className="w-4 h-4 text-[#0B3D91] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-slate-200 flex items-center justify-between">
                      <a
                        href={buildWhatsAppLink(service.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B3D91] hover:text-[#082E6E] transition-colors whitespace-nowrap"
                      >
                        <span>Agendar pelo WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </RevealSection>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* Galeria de Fotos Reais + Lightbox */}
        <section
          id="galeria"
          className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200"
        >
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#0B3D91]">
                  Galeria de Fotos
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#1A1D23]">
                  Nosso espaço e resultados reais
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#4A4A4A] max-w-md">
                Clique em qualquer imagem para ampliar e conferir de perto o
                padrão de acabamento da Paraná Lava Car.
              </p>
            </div>

            <PhotoGallery photos={REAL_GALLERY_PHOTOS} />
          </RevealSection>
        </section>

        {/* Depoimentos de Clientes */}
        <section
          id="depoimentos"
          className="py-16 sm:py-20 bg-white border-t border-slate-200"
        >
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs sm:text-sm font-medium text-[#0B3D91]">
                  Avaliações de Clientes
                </p>
                <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#1A1D23]">
                  Quem cuida do carro aqui recomenda
                </h2>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#4A4A4A]">
                <ShieldCheck
                  className="w-5 h-5 text-[#0B3D91] shrink-0"
                  aria-hidden="true"
                />
                <span>Atendimento direto e transparente em Cascavel - PR</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {TESTIMONIALS.map((item, index) => (
                <RevealSection
                  key={item.id}
                  delayMs={index * 70}
                  className="flex"
                >
                  <article className="flex flex-col justify-between w-full bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6">
                    <div>
                      <div
                        className="flex items-center gap-1 text-[#D97706]"
                        aria-label={`${item.rating} de 5 estrelas`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>

                      <p className="mt-4 text-sm sm:text-base text-[#1A1D23] leading-relaxed">
                        “{item.text}”
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200">
                      <p className="text-sm font-semibold text-[#1A1D23]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#4A4A4A] mt-0.5">
                        {item.vehicle}
                      </p>
                    </div>
                  </article>
                </RevealSection>
              ))}
            </div>
          </RevealSection>
        </section>

        {/* FAQ Accordion */}
        <section
          id="faq"
          className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200"
        >
          <RevealSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <p className="text-xs sm:text-sm font-medium text-[#0B3D91]">
                Perguntas Frequentes
              </p>
              <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#1A1D23]">
                Dúvidas comuns sobre nossos serviços
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#4A4A4A]">
                Tudo o que você precisa saber antes de trazer seu veículo para a
                Paraná Lava Car.
              </p>
            </div>

            <FaqAccordion items={FAQ_ITEMS} />
          </RevealSection>
        </section>

        {/* Localização & Contato */}
        <section
          id="contato"
          className="py-16 sm:py-20 bg-white border-t border-slate-200"
        >
          <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#0B3D91] text-white rounded-3xl p-6 sm:p-10 lg:p-12 overflow-hidden">
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs sm:text-sm font-medium text-[#A6C8FF]">
                    Visite a Paraná Lava Car
                  </p>
                  <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-white">
                    Pronto para deixar seu carro impecável?
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                    Estamos localizados no Bairro São Cristóvão, em Cascavel.
                    Envie uma mensagem pelo WhatsApp para tirar dúvidas ou
                    reservar seu horário.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div className="bg-[#082E6E] border border-white/15 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-[#A6C8FF] text-xs font-medium">
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Endereço</span>
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-semibold text-white leading-snug">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>

                  <div className="bg-[#082E6E] border border-white/15 rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-[#A6C8FF] text-xs font-medium">
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Telefone / WhatsApp</span>
                    </div>
                    <p className="mt-2 text-base sm:text-lg font-semibold text-white font-mono tabular-nums">
                      {BUSINESS_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0B3D91] bg-white hover:bg-slate-100 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#15803D]" />
                    <span>Chamar no WhatsApp</span>
                  </a>

                  <a
                    href={BUSINESS_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#4A4A4A] hover:bg-[#3A3A3A] rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[48px]"
                  >
                    <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Traçar Rota no Mapa</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-white/15 bg-[#082E6E]">
                  <ResilientImage
                    src={REAL_GALLERY_PHOTOS[3].url}
                    alt="Fachada e atendimento da Paraná Lava Car em Cascavel"
                    fallbackTitle={BUSINESS_INFO.address}
                    className="w-full h-full lg:h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#06142E]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <p className="absolute bottom-4 left-4 right-4 text-xs sm:text-sm font-medium text-white">
                    {BUSINESS_INFO.slogan} · São Cristóvão, Cascavel - PR
                  </p>
                </div>
              </div>
            </div>
          </RevealSection>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#06142E] text-slate-300 border-t border-[#162B52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-bold text-white">
              {BUSINESS_INFO.name}
            </p>
            <p className="text-sm text-slate-400 mt-1">
              {BUSINESS_INFO.slogan} · {BUSINESS_INFO.address}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <a href="#estudio-3d" className="hover:text-white transition-colors">
              Estúdio 3D
            </a>
            <a href="#servicos" className="hover:text-white transition-colors">
              Nossos Serviços
            </a>
            <a href="#galeria" className="hover:text-white transition-colors">
              Galeria
            </a>
            <a href="#depoimentos" className="hover:text-white transition-colors">
              Avaliações
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              Dúvidas
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-400">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.name}. Todos os
              direitos reservados.
            </p>
            <p className="font-mono tabular-nums">
              WhatsApp: {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsAppButton />
    </div>
  );
}
