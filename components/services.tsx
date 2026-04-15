'use client';

import { Instagram, TrendingUp, Palette, Zap, Video, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Instagram,
    title: 'Redes Sociales',
    description: 'Gestión completa de contenido, estrategia y publicaciones en todas tus plataformas digitales con enfoque en resultados.',
    tag: 'Social Media',
  },
  {
    icon: TrendingUp,
    title: 'Crecimiento y Conversión',
    description: 'Impulsa tu alcance, genera leads y aumenta ventas mediante estrategias de marketing digital comprobadas.',
    tag: 'Growth',
  },
  {
    icon: Palette,
    title: 'Branding y Diseño Visual',
    description: 'Rediseño de identidad visual, logos, guías de estilo y presencia de marca coherente y memorable.',
    tag: 'Branding',
  },
  {
    icon: Zap,
    title: 'Campañas Publicitarias',
    description: 'Publicidad segmentada en redes sociales con ROI garantizado y análisis detallado de resultados por campaña.',
    tag: 'Ads',
  },
  {
    icon: Video,
    title: 'Producción de Contenido',
    description: 'Reels, TikToks y videos cortos de alto impacto con producción profesional para maximizar el alcance orgánico.',
    tag: 'Video',
  },
  {
    icon: BarChart3,
    title: 'Análisis y Reportes',
    description: 'Reportes mensuales detallados con métricas clave, insights accionables y estrategia basada en datos.',
    tag: 'Analytics',
  },
];

export function Services() {
  return (
    <section
      id="servicios"
      style={{
        padding: '6rem 2rem',
        background: '#080F1A',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Section glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '400px',
          background: 'radial-gradient(ellipse, rgba(163,255,0,0.04) 0%, transparent 70%)',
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
            ¿Qué hacemos?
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
            Nuestros{' '}
            <span style={{ color: '#A3FF00' }}>Servicios</span>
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
            Soluciones integrales para impulsar tu negocio en el mundo digital
          </p>
        </div>

        {/* Service cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '1.5rem',
          }}
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                style={{
                  background: 'rgba(13,27,46,0.7)',
                  backdropFilter: 'blur(16px)',
                  border: '1px solid rgba(28,48,88,0.8)',
                  borderRadius: '1.25rem',
                  padding: '2rem',
                  position: 'relative',
                  overflow: 'hidden',
                  cursor: 'default',
                  transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'rgba(163,255,0,0.3)';
                  el.style.boxShadow = '0 0 0 1px rgba(163,255,0,0.08), 0 20px 60px rgba(0,0,0,0.4)';
                  el.style.transform = 'translateY(-4px)';
                  el.style.background = 'rgba(13,27,46,0.95)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = 'rgba(28,48,88,0.8)';
                  el.style.boxShadow = 'none';
                  el.style.transform = 'translateY(0)';
                  el.style.background = 'rgba(13,27,46,0.7)';
                }}
              >
                {/* Corner glow */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    right: '-30px',
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(163,255,0,0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                  }}
                />

                {/* Tag */}
                <span
                  style={{
                    display: 'inline-block',
                    background: 'rgba(163,255,0,0.1)',
                    color: '#A3FF00',
                    border: '1px solid rgba(163,255,0,0.2)',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    marginBottom: '1.25rem',
                  }}
                >
                  {service.tag}
                </span>

                {/* Icon */}
                <div
                  style={{
                    display: 'inline-flex',
                    padding: '0.8rem',
                    borderRadius: '0.875rem',
                    background: 'rgba(163,255,0,0.08)',
                    marginBottom: '1.25rem',
                  }}
                >
                  <Icon
                    style={{
                      width: '28px',
                      height: '28px',
                      color: '#A3FF00',
                    }}
                  />
                </div>

                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: '#F0F4FF',
                    margin: '0 0 0.6rem',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {service.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#8899BB', lineHeight: 1.65, margin: 0 }}>
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
