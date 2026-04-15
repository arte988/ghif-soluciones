'use client';

import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import { FormEvent, useState } from 'react';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hola! Soy ${formData.name}.%0AEmail: ${formData.email}%0AMensaje: ${formData.message}`;
    window.open(`https://wa.me/64034430?text=${text}`, '_blank');
    setFormData({ name: '', email: '', message: '' });
  };

  const inputStyle = (fieldName: string) => ({
    width: '100%',
    padding: '0.875rem 1.1rem',
    background: 'rgba(13,27,46,0.8)',
    border: `1px solid ${focused === fieldName ? 'rgba(163,255,0,0.5)' : 'rgba(28,48,88,0.9)'}`,
    borderRadius: '0.75rem',
    color: '#F0F4FF',
    fontSize: '0.9rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxShadow: focused === fieldName ? '0 0 0 3px rgba(163,255,0,0.08)' : 'none',
    boxSizing: 'border-box' as const,
  });

  const contactItems = [
    {
      icon: Mail,
      label: 'Email',
      value: 'info@ghif.com',
      href: 'mailto:info@ghif.com',
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '+64 034 430',
      href: 'https://wa.me/64034430',
    },
    {
      icon: MapPin,
      label: 'Ubicación',
      value: 'América Latina',
      href: null,
    },
  ];

  return (
    <section
      id="contacto"
      style={{
        padding: '6rem 2rem',
        background: '#080F1A',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(163,255,0,0.05) 0%, transparent 70%)',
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
            Hablemos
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
            <span style={{ color: '#A3FF00' }}>Contáctanos</span>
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
            Estamos listos para ayudarte a llevar tu marca al siguiente nivel
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
            gap: '3rem',
            maxWidth: '960px',
            margin: '0 auto',
          }}
        >
          {/* Contact Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h3
                style={{
                  fontSize: '1.35rem',
                  fontWeight: 700,
                  color: '#F0F4FF',
                  margin: '0 0 0.625rem',
                  letterSpacing: '-0.02em',
                }}
              >
                ¿Necesitas más información?
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#8899BB', lineHeight: 1.65, margin: 0 }}>
                Contáctanos por cualquiera de nuestros canales y un especialista te atenderá a la brevedad.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'flex-start',
                      padding: '1.25rem',
                      background: 'rgba(13,27,46,0.6)',
                      border: '1px solid rgba(28,48,88,0.8)',
                      borderRadius: '1rem',
                      transition: 'border-color 0.2s',
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(163,255,0,0.2)')}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(28,48,88,0.8)')}
                  >
                    <div
                      style={{
                        flexShrink: 0,
                        width: '42px',
                        height: '42px',
                        borderRadius: '0.75rem',
                        background: 'rgba(163,255,0,0.1)',
                        border: '1px solid rgba(163,255,0,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={18} color="#A3FF00" />
                    </div>
                    <div>
                      <h4
                        style={{
                          fontWeight: 600,
                          color: '#F0F4FF',
                          fontSize: '0.875rem',
                          margin: '0 0 0.2rem',
                        }}
                      >
                        {item.label}
                      </h4>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : undefined}
                          rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          style={{
                            color: '#8899BB',
                            fontSize: '0.875rem',
                            textDecoration: 'none',
                            transition: 'color 0.2s',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = '#A3FF00')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = '#8899BB')}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span style={{ color: '#8899BB', fontSize: '0.875rem' }}>{item.value}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/64034430"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                background: 'rgba(37,211,102,0.12)',
                color: '#25D366',
                border: '1px solid rgba(37,211,102,0.3)',
                fontWeight: 700,
                fontSize: '0.9rem',
                padding: '0.875rem 1.5rem',
                borderRadius: '0.75rem',
                textDecoration: 'none',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(37,211,102,0.2)';
                el.style.transform = 'translateY(-2px)';
                el.style.boxShadow = '0 10px 30px rgba(37,211,102,0.2)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = 'rgba(37,211,102,0.12)';
                el.style.transform = 'translateY(0)';
                el.style.boxShadow = 'none';
              }}
            >
              <MessageCircle size={18} />
              Chatear por WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
              background: 'rgba(13,27,46,0.5)',
              border: '1px solid rgba(28,48,88,0.8)',
              borderRadius: '1.5rem',
              padding: '2.25rem',
              backdropFilter: 'blur(16px)',
            }}
          >
            <div>
              <label
                htmlFor="name"
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#F0F4FF',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Nombre
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
                required
                style={inputStyle('name')}
                placeholder="Tu nombre completo"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#F0F4FF',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
                required
                style={inputStyle('email')}
                placeholder="tu@email.com"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                style={{
                  display: 'block',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  color: '#F0F4FF',
                  marginBottom: '0.5rem',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                }}
              >
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
                required
                rows={4}
                style={{ ...inputStyle('message'), resize: 'none' }}
                placeholder="Cuéntanos sobre tu proyecto..."
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                background: '#A3FF00',
                color: '#080F1A',
                fontWeight: 700,
                fontSize: '0.95rem',
                padding: '0.95rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                transition: 'all 0.2s ease',
                boxShadow: '0 0 25px rgba(163,255,0,0.25)',
                letterSpacing: '0.02em',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = '#B8FF26';
                el.style.boxShadow = '0 0 45px rgba(163,255,0,0.45)';
                el.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLElement;
                el.style.background = '#A3FF00';
                el.style.boxShadow = '0 0 25px rgba(163,255,0,0.25)';
                el.style.transform = 'translateY(0)';
              }}
            >
              Enviar Mensaje
              <Send size={16} />
            </button>

            {submitted && (
              <div
                style={{
                  padding: '1rem 1.25rem',
                  background: 'rgba(163,255,0,0.1)',
                  border: '1px solid rgba(163,255,0,0.3)',
                  borderRadius: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <span style={{ fontSize: '1rem' }}>✅</span>
                <p style={{ color: '#A3FF00', fontWeight: 600, fontSize: '0.875rem', margin: 0 }}>
                  ¡Mensaje enviado con éxito! Te contactaremos pronto.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
