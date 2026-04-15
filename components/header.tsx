'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#servicios', label: 'Servicios' },
    { href: '#planes', label: 'Planes' },
    { href: '#contacto', label: 'Contacto' },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: scrolled
          ? 'rgba(8,15,26,0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(28,48,88,0.8)' : '1px solid transparent',
        transition: 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
        boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
      }}
    >
      <nav
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 2rem',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          href="#"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            transition: 'opacity 0.2s',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logob2-gCHeWUiwEG6NsLSJulkcorPBdWZqJN.png"
            alt="Ghif Soluciones"
            width={150}
            height={60}
            style={{ height: 'auto', objectFit: 'contain' }}
            priority
          />
        </Link>

        {/* Desktop Links */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem',
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                color: '#8899BB',
                fontWeight: 500,
                fontSize: '0.9rem',
                letterSpacing: '0.02em',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#8899BB')}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="https://landingpages-ivory.vercel.app/"
            target="_blank"
            style={{
              color: '#8899BB',
              fontWeight: 500,
              fontSize: '0.9rem',
              letterSpacing: '0.02em',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8899BB')}
          >
            Más productos
          </Link>

          <Link
            href="#contacto"
            style={{
              background: '#A3FF00',
              color: '#080F1A',
              fontWeight: 700,
              fontSize: '0.875rem',
              padding: '0.55rem 1.4rem',
              borderRadius: '999px',
              textDecoration: 'none',
              transition: 'all 0.2s ease',
              boxShadow: '0 0 20px rgba(163,255,0,0.25)',
              letterSpacing: '0.01em',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '#B8FF26';
              el.style.boxShadow = '0 0 35px rgba(163,255,0,0.5)';
              el.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLElement;
              el.style.background = '#A3FF00';
              el.style.boxShadow = '0 0 20px rgba(163,255,0,0.25)';
              el.style.transform = 'translateY(0)';
            }}
          >
            Cotizar ahora
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          style={{
            background: 'none',
            border: '1px solid rgba(28,48,88,0.8)',
            color: '#F0F4FF',
            borderRadius: '0.5rem',
            padding: '0.5rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            transition: 'border-color 0.2s',
          }}
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div
          style={{
            background: 'rgba(8,15,26,0.97)',
            backdropFilter: 'blur(20px)',
            borderTop: '1px solid rgba(28,48,88,0.8)',
            padding: '1.5rem 2rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  color: '#8899BB',
                  fontWeight: 500,
                  fontSize: '1rem',
                  textDecoration: 'none',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid rgba(28,48,88,0.5)',
                  transition: 'color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#8899BB')}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="https://landingpages-ivory.vercel.app/"
              target="_blank"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                color: '#8899BB',
                fontWeight: 500,
                fontSize: '1rem',
                textDecoration: 'none',
                padding: '0.5rem 0',
                borderBottom: '1px solid rgba(28,48,88,0.5)',
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#8899BB')}
            >
              Más productos
            </Link>
            <Link
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              style={{
                background: '#A3FF00',
                color: '#080F1A',
                fontWeight: 700,
                fontSize: '0.95rem',
                padding: '0.75rem 1.5rem',
                borderRadius: '999px',
                textDecoration: 'none',
                textAlign: 'center',
                marginTop: '0.5rem',
              }}
            >
              Cotizar ahora
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
