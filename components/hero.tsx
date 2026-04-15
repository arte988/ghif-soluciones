'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
      }}
    >
      {/* ── Background image (ocupa toda la sección) ── */}
      <Image
        src="/hero-bg.png"
        alt="Ghif Soluciones - Marketing Digital Profesional"
        fill
        priority
        style={{
          objectFit: 'cover',
          objectPosition: 'center',
          zIndex: 0,
        }}
      />

      {/* ── Overlay gradient oscuro para que el texto sea legible ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(100deg, rgba(8,15,26,0.92) 0%, rgba(8,15,26,0.75) 45%, rgba(8,15,26,0.45) 100%)',
          zIndex: 1,
        }}
      />

      {/* ── Noise / grain overlay sutil ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.04,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: '200px',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* ── Contenido principal (encima de la imagen) ── */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          padding: '8rem 2rem 6rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          alignItems: 'flex-start',
        }}
      >
        {/* Badge */}
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'rgba(163,255,0,0.12)',
            color: '#A3FF00',
            border: '1px solid rgba(163,255,0,0.3)',
            fontSize: '0.72rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            backdropFilter: 'blur(8px)',
          }}
        >
          <Sparkles size={12} />
          Agencia Digital Certificada
        </span>

        {/* Headline */}
        <h1
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 5rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            color: '#F0F4FF',
            letterSpacing: '-0.04em',
            margin: 0,
            maxWidth: '14ch',
            textShadow: '0 2px 40px rgba(0,0,0,0.6)',
          }}
        >
          Expande tu{' '}
          <span
            style={{
              color: '#A3FF00',
              textShadow: '0 0 50px rgba(163,255,0,0.5), 0 0 100px rgba(163,255,0,0.2)',
            }}
          >
            presencia
          </span>{' '}
          digital
        </h1>

        {/* Subheadline */}
        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: 'rgba(240,244,255,0.78)',
            lineHeight: 1.65,
            margin: 0,
            maxWidth: '46ch',
            textShadow: '0 1px 20px rgba(0,0,0,0.5)',
          }}
        >
          Servicios profesionales de administración de redes sociales,
          branding y publicidad para hacer crecer tu marca en el mundo digital.
        </p>

        {/* ── BOTONES ENCIMA DE LA IMAGEN ── */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', paddingTop: '0.5rem' }}>
          <Link
            href="#planes"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: '#A3FF00',
              color: '#080F1A',
              fontWeight: 800,
              fontSize: '1rem',
              padding: '0.95rem 2.25rem',
              borderRadius: '0.875rem',
              textDecoration: 'none',
              transition: 'all 0.22s ease',
              boxShadow: '0 0 35px rgba(163,255,0,0.4), 0 8px 30px rgba(0,0,0,0.4)',
              letterSpacing: '0.01em',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '#BCFF26';
              el.style.boxShadow = '0 0 60px rgba(163,255,0,0.6), 0 12px 40px rgba(0,0,0,0.5)';
              el.style.transform = 'translateY(-3px) scale(1.02)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '#A3FF00';
              el.style.boxShadow = '0 0 35px rgba(163,255,0,0.4), 0 8px 30px rgba(0,0,0,0.4)';
              el.style.transform = 'translateY(0) scale(1)';
            }}
          >
            Ver Planes
            <ArrowRight size={20} />
          </Link>

          <Link
            href="#contacto"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'rgba(255,255,255,0.08)',
              color: '#F0F4FF',
              fontWeight: 700,
              fontSize: '1rem',
              padding: '0.95rem 2.25rem',
              borderRadius: '0.875rem',
              border: '1px solid rgba(255,255,255,0.2)',
              textDecoration: 'none',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              transition: 'all 0.22s ease',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = 'rgba(163,255,0,0.12)';
              el.style.borderColor = 'rgba(163,255,0,0.45)';
              el.style.color = '#A3FF00';
              el.style.transform = 'translateY(-3px)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = 'rgba(255,255,255,0.08)';
              el.style.borderColor = 'rgba(255,255,255,0.2)';
              el.style.color = '#F0F4FF';
              el.style.transform = 'translateY(0)';
            }}
          >
            Contactarnos
          </Link>
        </div>


      </div>

      {/* ── Línea de degradado en la parte inferior (transición hacia el resto de la página) ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '180px',
          background: 'linear-gradient(to bottom, transparent, #080F1A)',
          zIndex: 5,
          pointerEvents: 'none',
        }}
      />
    </section>
  );
}
