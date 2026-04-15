'use client';

import { Check, Star } from 'lucide-react';

const plans = [
  {
    name: 'Gift Básico',
    subtitle: 'Presencia & Estética',
    price: '$60',
    period: '/mes + IVA',
    description: 'Ideal para mantener un perfil activo y profesional',
    features: [
      '10 posts mensuales en Instagram y Facebook',
      'Diseño profesional incluido',
      'Historias destacadas optimizadas',
      'Botón de contacto directo a WhatsApp',
      'Reporte básico de métricas mensuales',
    ],
    highlighted: false,
    badge: null,
  },
  {
    name: 'Gift Estándar',
    subtitle: 'Crecimiento & Conversión',
    price: '$145',
    period: '/mes + IVA',
    description: 'Para marcas que buscan posicionarse y generar leads de calidad',
    features: [
      '20-22 posts en Facebook, Instagram y TikTok',
      'Enfoque en Reels y TikToks cortos',
      'Historias interactivas (encuestas, preguntas)',
      'Reunión mensual de estrategia',
      'Gestión de campañas publicitarias (Ads)',
      'Reporte detallado de crecimiento e interacción',
      'Meta: 1,000 reproducciones por video',
    ],
    highlighted: true,
    badge: 'Más Popular',
  },
  {
    name: 'Gift Ads',
    subtitle: 'Campaña de Objetivo Específico',
    price: '$125',
    period: '/campaña + inversión',
    description: 'Para impulsar objetivos concretos con publicidad pagada',
    features: [
      'Tarifa de agencia: $125 (pago único)',
      'Estudio de mercado y análisis de audiencia',
      'Línea de diseño exclusiva para campaña',
      'Toma de fotos y videos profesional',
      'Configuración y segmentación técnica',
      'Monitoreo durante toda la campaña',
      'Reporte de rendimiento final',
    ],
    highlighted: false,
    badge: null,
  },
  {
    name: 'Gift Branding',
    subtitle: 'Rediseño de Identidad Visual',
    price: '$150',
    period: 'pago único',
    description: 'Para modernizar y reestructurar tu imagen de marca',
    features: [
      'Rediseño de logotipo minimalista',
      'Hasta 2 rondas de ajustes',
      'Variaciones y formatos del logo',
      'Paleta de colores corporativos',
      'Selección de tipografía',
      'Manual de marca en PDF',
      'Archivos en alta resolución (.PNG, .JPG, .SVG)',
    ],
    highlighted: false,
    badge: null,
  },
];

export function Pricing() {
  return (
    <section
      id="planes"
      style={{
        padding: '6rem 2rem',
        background: 'linear-gradient(180deg, #080F1A 0%, #0A1628 50%, #080F1A 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background decoration */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1px',
          height: '100%',
          background: 'linear-gradient(to bottom, transparent, rgba(163,255,0,0.15), transparent)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 10 }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span
            style={{
              display: 'inline-block',
              background: 'rgba(163,255,0,0.1)',
              color: '#A3FF00',
              border: '1px solid rgba(163,255,0,0.25)',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              padding: '0.35rem 1rem',
              borderRadius: '999px',
              marginBottom: '1.25rem',
            }}
          >
            Inversión inteligente
          </span>
          <h2
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.25rem)',
              fontWeight: 800,
              color: '#F0F4FF',
              letterSpacing: '-0.03em',
              margin: '0 0 1rem',
              lineHeight: 1.1,
            }}
          >
            Planes y{' '}
            <span style={{ color: '#A3FF00' }}>Precios</span>
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              color: '#8899BB',
              maxWidth: '48ch',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Elige el plan perfecto para tu negocio y acelera tu crecimiento digital
          </p>
        </div>

        {/* Plans grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.5rem',
            alignItems: 'start',
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                position: 'relative',
                borderRadius: '1.5rem',
                padding: plan.highlighted ? '2.25rem 2rem' : '2rem',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                overflow: 'hidden',
                ...(plan.highlighted
                  ? {
                      background: 'linear-gradient(145deg, #112240 0%, #0D1B2E 100%)',
                      border: '1px solid rgba(163,255,0,0.4)',
                      boxShadow: '0 0 0 1px rgba(163,255,0,0.1), 0 30px 80px rgba(0,0,0,0.5), 0 0 60px rgba(163,255,0,0.08)',
                    }
                  : {
                      background: 'rgba(13,27,46,0.6)',
                      backdropFilter: 'blur(16px)',
                      border: '1px solid rgba(28,48,88,0.8)',
                    }),
              }}
              onMouseEnter={(e) => {
                if (!plan.highlighted) {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'rgba(163,255,0,0.25)';
                  el.style.boxShadow = '0 20px 60px rgba(0,0,0,0.4)';
                  el.style.transform = 'translateY(-4px)';
                }
              }}
              onMouseLeave={(e) => {
                if (!plan.highlighted) {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'rgba(28,48,88,0.8)';
                  el.style.boxShadow = 'none';
                  el.style.transform = 'translateY(0)';
                }
              }}
            >
              {/* Highlighted glow */}
              {plan.highlighted && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-50px',
                    right: '-50px',
                    width: '200px',
                    height: '200px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(163,255,0,0.15) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />
              )}

              <div style={{ position: 'relative', zIndex: 10 }}>
                {/* Badge */}
                {plan.badge && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      background: '#A3FF00',
                      color: '#080F1A',
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      padding: '0.3rem 0.8rem',
                      borderRadius: '999px',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <Star size={10} />
                    {plan.badge}
                  </div>
                )}

                {/* Plan name & subtitle */}
                <h3
                  style={{
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: '#F0F4FF',
                    margin: '0 0 0.3rem',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {plan.name}
                </h3>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: '#A3FF00',
                    fontWeight: 600,
                    marginBottom: '1.5rem',
                    letterSpacing: '0.02em',
                  }}
                >
                  {plan.subtitle}
                </p>

                {/* Price */}
                <div style={{ marginBottom: '1.5rem' }}>
                  <span
                    style={{
                      fontSize: '3rem',
                      fontWeight: 800,
                      color: '#F0F4FF',
                      letterSpacing: '-0.04em',
                      lineHeight: 1,
                    }}
                  >
                    {plan.price}
                  </span>
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.8rem',
                      color: '#8899BB',
                      marginTop: '0.3rem',
                    }}
                  >
                    {plan.period}
                  </span>
                </div>

                {/* Description */}
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: '#8899BB',
                    lineHeight: 1.6,
                    marginBottom: '1.75rem',
                    paddingBottom: '1.75rem',
                    borderBottom: '1px solid rgba(28,48,88,0.8)',
                  }}
                >
                  {plan.description}
                </p>

                {/* CTA Button */}
                <button
                  style={{
                    width: '100%',
                    padding: '0.875rem',
                    borderRadius: '0.75rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    border: 'none',
                    transition: 'all 0.2s ease',
                    marginBottom: '1.75rem',
                    ...(plan.highlighted
                      ? {
                          background: '#A3FF00',
                          color: '#080F1A',
                          boxShadow: '0 0 30px rgba(163,255,0,0.35)',
                        }
                      : {
                          background: 'transparent',
                          color: '#F0F4FF',
                          border: '1px solid rgba(163,255,0,0.3)',
                        }),
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    if (plan.highlighted) {
                      el.style.background = '#B8FF26';
                      el.style.boxShadow = '0 0 50px rgba(163,255,0,0.5)';
                    } else {
                      el.style.background = 'rgba(163,255,0,0.08)';
                      el.style.color = '#A3FF00';
                    }
                    el.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    if (plan.highlighted) {
                      el.style.background = '#A3FF00';
                      el.style.boxShadow = '0 0 30px rgba(163,255,0,0.35)';
                      el.style.color = '#080F1A';
                    } else {
                      el.style.background = 'transparent';
                      el.style.color = '#F0F4FF';
                    }
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  Comenzar ahora
                </button>

                {/* Features list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  {plan.features.map((feature) => (
                    <div key={feature} style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
                      <div
                        style={{
                          flexShrink: 0,
                          marginTop: '2px',
                          width: '18px',
                          height: '18px',
                          borderRadius: '50%',
                          background: 'rgba(163,255,0,0.15)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Check size={11} color="#A3FF00" strokeWidth={2.5} />
                      </div>
                      <span style={{ fontSize: '0.845rem', color: '#8899BB', lineHeight: 1.5 }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
