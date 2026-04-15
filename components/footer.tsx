'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
];

const footerLinks = {
  Servicios: [
    { label: 'Redes Sociales', href: '#servicios' },
    { label: 'Branding', href: '#servicios' },
    { label: 'Publicidad Digital', href: '#servicios' },
    { label: 'Producción Video', href: '#servicios' },
  ],
  Empresa: [
    { label: 'Sobre Nosotros', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Planes', href: '#planes' },
    { label: 'Más Productos', href: 'https://landingpages-ivory.vercel.app/' },
  ],
};

export function Footer() {
  return (
    <footer
      style={{
        background: '#050B14',
        borderTop: '1px solid rgba(28,48,88,0.8)',
        padding: '4rem 2rem 2rem',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top glow */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '1px',
          background: 'linear-gradient(to right, transparent, rgba(163,255,0,0.3), transparent)',
        }}
      />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Top grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: '2.5rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid rgba(28,48,88,0.6)',
          }}
        >
          {/* Brand column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', gridColumn: 'span 1' }}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logob2-gCHeWUiwEG6NsLSJulkcorPBdWZqJN.png"
              alt="Ghif Soluciones"
              width={130}
              height={50}
              style={{ height: 'auto', objectFit: 'contain' }}
            />
            <p style={{ fontSize: '0.85rem', color: '#8899BB', lineHeight: 1.65, margin: 0, maxWidth: '22ch' }}>
              Tu agencia digital de confianza. Impulsamos marcas con estrategias que generan resultados reales.
            </p>

            {/* Social icons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.25rem' }}>
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '0.5rem',
                    background: 'rgba(28,48,88,0.5)',
                    border: '1px solid rgba(28,48,88,0.9)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#8899BB',
                    transition: 'all 0.2s ease',
                    textDecoration: 'none',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'rgba(163,255,0,0.12)';
                    el.style.borderColor = 'rgba(163,255,0,0.3)';
                    el.style.color = '#A3FF00';
                    el.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.background = 'rgba(28,48,88,0.5)';
                    el.style.borderColor = 'rgba(28,48,88,0.9)';
                    el.style.color = '#8899BB';
                    el.style.transform = 'translateY(0)';
                  }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h4
                style={{
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#F0F4FF',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  margin: 0,
                }}
              >
                {section}
              </h4>
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      style={{
                        fontSize: '0.875rem',
                        color: '#8899BB',
                        textDecoration: 'none',
                        transition: 'color 0.2s',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = '#8899BB')}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter / CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h4
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#F0F4FF',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              ¿Listo para crecer?
            </h4>
            <p style={{ fontSize: '0.83rem', color: '#8899BB', lineHeight: 1.6, margin: 0 }}>
              Agenda una consulta gratuita hoy.
            </p>
            <Link
              href="#contacto"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(163,255,0,0.1)',
                color: '#A3FF00',
                border: '1px solid rgba(163,255,0,0.25)',
                fontWeight: 700,
                fontSize: '0.82rem',
                padding: '0.65rem 1.25rem',
                borderRadius: '0.6rem',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
                letterSpacing: '0.03em',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = '#A3FF00';
                el.style.color = '#080F1A';
                el.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(163,255,0,0.1)';
                el.style.color = '#A3FF00';
                el.style.transform = 'translateY(0)';
              }}
            >
              Cotizar gratis →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1.75rem',
            gap: '1rem',
          }}
        >
          <p style={{ fontSize: '0.8rem', color: '#5A6A82', margin: 0 }}>
            © 2025 Ghif Soluciones. Todos los derechos reservados.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacidad', 'Términos'].map((item) => (
              <Link
                key={item}
                href="#"
                style={{
                  fontSize: '0.8rem',
                  color: '#5A6A82',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#5A6A82')}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
