import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  INCLUDED_FEATURES,
  SHORT_BENEFITS,
  type WebsiteRef,
} from '../data/catalog';

export type ModalTab = 'incluye' | 'beneficios' | 'demo';

interface InfoModalProps {
  activeTab: ModalTab | null;
  onClose: () => void;
  previewItem: WebsiteRef | null;
  onPreviewItem: (item: WebsiteRef | null) => void;
}

export function InfoModal({
  activeTab,
  onClose,
  previewItem,
  onPreviewItem,
}: InfoModalProps) {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const waLinkRef = useRef<HTMLAnchorElement>(null);
  const previewScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeTab && !previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewItem) {
          onPreviewItem(null);
        } else {
          onClose();
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeTab, previewItem, onClose, onPreviewItem]);

  useEffect(() => {
    if (previewItem && previewScrollRef.current) {
      previewScrollRef.current.scrollTop = 0;
    }
  }, [previewItem]);

  const isFormValid = Boolean(name.trim() && business.trim() && contact.trim());

  const directWaUrl = useMemo(() => {
    const lines = [
      'Hola, quiero pedir mi demo gratis de landing page (desde $35 pago único).',
      `Nombre: ${name.trim()}`,
      `Negocio: ${business.trim()}`,
      `Contacto: ${contact.trim()}`,
      'Diseño: Me gustaría que tú te encargues del diseño (si tengo alguna referencia te la envío por aquí para conversar sobre el diseño).',
    ];
    return buildWhatsAppUrl(lines.join('\n'));
  }, [name, business, contact]);

  const handleDirectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isFormValid) {
      e.preventDefault();
      setError('Completa tu nombre, negocio y WhatsApp o Instagram.');
      return;
    }
    setError('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setError('Completa tu nombre, negocio y WhatsApp o Instagram.');
      return;
    }
    setError('');
    waLinkRef.current?.click();
  };

  if (!activeTab && !previewItem) return null;

  return (
    <div
      className="fixed inset-0 z-500 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="cg-backdrop absolute inset-0"
        onClick={() => (previewItem ? onPreviewItem(null) : onClose())}
        aria-hidden="true"
      />

      {/* Vista ampliada sencilla: únicamente el diseño con scroll y el botón X para salir */}
      {previewItem ? (
        <div className="cg-modal relative z-10 flex w-full max-w-3xl max-h-[88vh] flex-col overflow-hidden rounded-[24px] p-2 sm:p-3">
          <button
            type="button"
            onClick={() => onPreviewItem(null)}
            aria-label="Cerrar"
            className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0b0e12]/90 text-white transition hover:bg-white/[0.18] focus-visible:outline-2 focus-visible:outline-[#b7e24b]"
          >
            <X size={16} />
          </button>

          <div
            ref={previewScrollRef}
            className="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y rounded-[18px] bg-[#080b10]/70 p-2 sm:p-3"
          >
            <img
              src={previewItem.image}
              alt={previewItem.alt}
              width={540}
              height={908}
              decoding="async"
              referrerPolicy="no-referrer"
              className="mx-auto block w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      ) : (
        <div className="cg-modal relative z-10 flex w-full max-w-4xl max-h-[88vh] flex-col overflow-hidden rounded-[26px] p-3 sm:p-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/14 bg-[#0b0e12]/90 text-white/80 transition hover:bg-white/[0.14] hover:text-white focus-visible:outline-2 focus-visible:outline-[#b7e24b]"
          >
            <X size={16} />
          </button>

          <div className="modal-scroll min-h-0 flex-1 overflow-y-auto overscroll-contain touch-pan-y">
            {activeTab === 'incluye' && (
              <div className="flex flex-col gap-3">
                <div className="cg-tile rounded-[18px] p-6 pr-12 md:pr-14">
                  <p className="cg-kicker">Todo incluido</p>
                  <ul className="mt-4 grid gap-x-8 divide-y divide-white/[0.07] md:grid-cols-2 md:divide-y-0">
                    {INCLUDED_FEATURES.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-3 py-2.5 text-sm font-medium leading-snug text-white/90 first:pt-1 last:pb-1 md:border-b md:border-white/[0.07] md:py-3"
                      >
                        <Check
                          size={15}
                          strokeWidth={2.8}
                          className="mt-0.5 shrink-0 text-[#b7e24b]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid gap-3 md:grid-cols-12">
                  <div className="cg-tile flex flex-col justify-between rounded-[18px] p-5 md:col-span-5">
                    <p className="cg-kicker">Entrega estimada</p>
                    <div className="mt-4 flex items-end gap-2">
                      <div className="flex-1">
                        <div className="h-9 w-full rounded-lg bg-white/95" />
                        <span className="mt-1.5 block text-[10px] uppercase tracking-wider text-white/45">
                          Diseño · Día 1
                        </span>
                      </div>
                      <div className="w-1/3">
                        <div className="cg-hatch h-9 w-full rounded-lg border border-white/15" />
                        <span className="mt-1.5 block text-[10px] uppercase tracking-wider text-white/45">
                          Link · Día 2–3
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="cg-tile-soft flex flex-col justify-between gap-4 rounded-[18px] p-6 sm:flex-row sm:items-end md:col-span-7">
                    <div>
                      <p className="cg-kicker">Inversión única</p>
                      <div className="mt-3 flex items-baseline gap-2.5">
                        <span className="text-5xl font-extrabold tracking-tight text-white tabular-nums">
                          $35
                        </span>
                        <span className="text-xl font-medium text-white/30">/</span>
                        <span className="text-2xl font-bold text-[#b7e24b] tabular-nums">$0</span>
                      </div>
                      <div className="mt-1 flex items-center gap-6 text-xs text-white/55">
                        <span>pago único</span>
                        <span>mensualidades</span>
                      </div>
                    </div>

                    <div className="sm:max-w-[240px] sm:text-right">
                      <span className="cg-chip">Método de pago: Yappy o tarjeta</span>
                      <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                        Primero ves tu demo gratis; solo pagas por Yappy o tarjeta directamente si
                        decides publicarla.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'beneficios' && (
              <div className="grid gap-3 md:grid-cols-12">
                <div className="cg-tile-soft flex flex-col justify-between rounded-[18px] p-6 md:col-span-5">
                  <div>
                    <p className="cg-kicker">Impacto directo</p>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-white">
                      Más citas,
                      <br />
                      <span className="text-[#b7e24b]">menos vueltas.</span>
                    </h2>
                    <p className="mt-3 text-xs leading-relaxed text-white/60">
                      Un solo enlace claro para Instagram, Google Maps y anuncios que lleva al
                      cliente listo a tu WhatsApp.
                    </p>
                  </div>

                  <p className="mt-8 border-t border-white/10 pt-4 text-[11px] uppercase tracking-wider text-white/45">
                    Pago único desde $35 · Entrega 2–3 días
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 md:col-span-7">
                  {SHORT_BENEFITS.map((b, idx) => (
                    <div
                      key={b.num}
                      className={`cg-tile flex flex-col justify-between rounded-[18px] p-5 ${
                        idx === 1 ? 'sm:pr-12' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-extrabold tracking-tight text-white tabular-nums">
                          {b.num}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#b7e24b]" />
                      </div>
                      <div className="mt-6">
                        <h3 className="text-sm font-bold tracking-tight text-white">{b.title}</h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-white/55">{b.line}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'demo' && (
              <div className="grid gap-3 md:grid-cols-12">
                <div className="cg-tile-soft flex flex-col justify-between rounded-[18px] p-6 md:col-span-4">
                  <div>
                    <p className="cg-kicker">Sin compromiso</p>
                    <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
                      Tu demo <span className="text-[#b7e24b]">gratis.</span>
                    </h2>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/60">
                      Envíanos tus datos y te mostramos cómo se vería tu negocio antes de pagar.
                    </p>
                  </div>

                  <div className="mt-8 space-y-2.5 border-t border-white/10 pt-4 text-xs">
                    <div className="flex justify-between">
                      <span className="text-white/45">Precio</span>
                      <span className="font-bold text-white tabular-nums">Desde $35</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/45">Entrega</span>
                      <span className="font-semibold text-white">2–3 días</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/45">Mensualidad</span>
                      <span className="font-semibold text-[#b7e24b]">$0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/45">Método de pago</span>
                      <span className="font-semibold text-white">Yappy o tarjeta</span>
                    </div>
                  </div>
                </div>

                <form
                  onSubmit={handleFormSubmit}
                  className="cg-tile rounded-[18px] p-6 pr-12 md:col-span-8 md:pr-14"
                  noValidate
                >
                  <p className="cg-kicker">Datos para WhatsApp</p>

                  <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="m-name" className="block text-xs font-medium text-white/75">
                        Nombre *
                      </label>
                      <input
                        id="m-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="Tu nombre"
                        className="cg-input mt-1.5 h-10 w-full rounded-xl px-3.5 text-sm text-white placeholder:text-white/30"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="m-business"
                        className="block text-xs font-medium text-white/75"
                      >
                        Negocio *
                      </label>
                      <input
                        id="m-business"
                        type="text"
                        value={business}
                        onChange={(e) => {
                          setBusiness(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="Ej: Salón, clínica, taller"
                        className="cg-input mt-1.5 h-10 w-full rounded-xl px-3.5 text-sm text-white placeholder:text-white/30"
                      />
                    </div>
                  </div>

                  <div className="mt-3.5">
                    <label htmlFor="m-contact" className="block text-xs font-medium text-white/75">
                      WhatsApp o Instagram *
                    </label>
                    <input
                      id="m-contact"
                      type="text"
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="@minegocio o número"
                      className="cg-input mt-1.5 h-10 w-full rounded-xl px-3.5 text-sm text-white placeholder:text-white/30"
                    />
                  </div>

                  <p className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs leading-relaxed text-white/70">
                    Yo me encargo del diseño. Si tienes alguna referencia, puedes enviármela por
                    WhatsApp y ahí hablamos sobre el diseño.
                  </p>

                  {error && (
                    <p role="alert" className="mt-3.5 text-xs font-medium text-rose-300">
                      {error}
                    </p>
                  )}

                  <a
                    ref={waLinkRef}
                    href={directWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDirectClick}
                    className="cg-btn-lime mt-5 w-full !h-11 !text-sm"
                  >
                    <MessageCircle size={15} strokeWidth={2.2} />
                    Enviar por WhatsApp
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </a>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
