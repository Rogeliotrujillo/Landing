import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { WEBSITE_REFS, type WebsiteRef } from '../data/catalog';
import type { ModalTab } from './InfoModal';

interface HeroSectionProps {
  activeTab: ModalTab | null;
  paused: boolean;
  onOpenTab: (tab: ModalTab) => void;
  onPreviewRef: (refItem: WebsiteRef) => void;
}

const CW = 1172;
const RING_RADIUS = 880;
const RING_COUNT = 27;
const RING_STEP = 360 / RING_COUNT;
const CULL_ANGLE = 50;
const AUTO_SPEED = 3.8; // deg/s de deriva continua suave

export const HeroSection = React.memo(function HeroSection({
  activeTab,
  paused,
  onOpenTab,
  onPreviewRef,
}: HeroSectionProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const visibleStateRef = useRef<boolean[]>(new Array(RING_COUNT).fill(true));

  const phaseRef = useRef(58);
  const velocityRef = useRef(0);
  const introActiveRef = useRef(false);
  const introElapsedRef = useRef(0);
  const activeGestureRef = useRef<'touch' | 'pointer' | null>(null);
  const hoveredRef = useRef(false);
  const lastXRef = useRef(0);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const lastMoveTimeRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const activeTouchIdRef = useRef<number | null>(null);

  const lastRenderedPhaseRef = useRef<number>(Number.NaN);
  const metricsRef = useRef({
    isMobile: false,
    radius: RING_RADIUS,
    cull: CULL_ANGLE,
    angleMult: 1.0,
    sensitivity: 0.14,
  });
  const introStartedRef = useRef(false);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const updateScale = () => {
      const el = canvasRef.current;
      const stage = stageRef.current;
      const vw = window.innerWidth;
      const vh = stage ? stage.clientHeight || window.innerHeight : window.innerHeight;
      const isMobile = vw <= 700;

      metricsRef.current = isMobile
        ? {
            isMobile: true,
            radius: 460,
            cull: 30,
            angleMult: 1.62,
            sensitivity: 0.25,
          }
        : {
            isMobile: false,
            radius: RING_RADIUS,
            cull: CULL_ANGLE,
            angleMult: 1.0,
            sensitivity: 0.14,
          };

      lastRenderedPhaseRef.current = Number.NaN;

      if (!el) return;
      if (isMobile) {
        el.style.removeProperty('--k');
        return;
      }
      const k = Math.min(vw / CW, vh / 648);
      el.style.setProperty('--k', k.toFixed(4));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    window.visualViewport?.addEventListener('resize', updateScale);
    return () => {
      window.removeEventListener('resize', updateScale);
      window.visualViewport?.removeEventListener('resize', updateScale);
    };
  }, []);

  // Bucle 3D siempre con Z >= 0 (evita que tarjetas queden detrás del plano z=0 en iOS/Android)
  useEffect(() => {
    if (!introStartedRef.current) {
      introStartedRef.current = true;
      introActiveRef.current = true;
      introElapsedRef.current = 0;
      velocityRef.current = -135;
    }

    const placeCards = () => {
      const phase = phaseRef.current;
      if (phase === lastRenderedPhaseRef.current) return;
      lastRenderedPhaseRef.current = phase;

      const { isMobile, radius, cull, angleMult } = metricsRef.current;
      const rotMult = isMobile ? 1.08 : 1.04;

      for (let i = 0; i < RING_COUNT; i++) {
        const card = cardRefs.current[i];
        if (!card) continue;
        const a = (((i * RING_STEP + phase) % 360) + 540) % 360 - 180;
        const absA = Math.abs(a);
        if (absA > cull) {
          if (visibleStateRef.current[i]) {
            visibleStateRef.current[i] = false;
            card.style.visibility = 'hidden';
            card.style.opacity = '0';
            card.style.pointerEvents = 'none';
          }
          continue;
        }
        if (!visibleStateRef.current[i]) {
          visibleStateRef.current[i] = true;
          card.style.visibility = 'visible';
          card.style.pointerEvents = 'auto';
        }
        const effAngle = a * angleMult;
        const r = (effAngle * Math.PI) / 180;
        const s = Math.sin(r);
        const c = Math.cos(r);
        const x = radius * s;
        // z siempre >= 0 para mantener hit-testing y render 3D intactos en móviles
        const z = radius * (1 - c);
        const absFrac = absA / cull;
        const edgeFade = absFrac > 0.76 ? Math.max(0, 1 - (absFrac - 0.76) / 0.24) : 1;
        const rotY = -effAngle * rotMult;

        card.style.transform = `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${rotY.toFixed(1)}deg)`;
        card.style.opacity = edgeFade.toFixed(2);
      }
    };

    placeCards();

    if (paused) return;

    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (pausedRef.current) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (activeGestureRef.current === null) {
        if (introActiveRef.current) {
          introElapsedRef.current += dt;
          const t = Math.min(introElapsedRef.current / 1.2, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const currentSpeed = -135 + (-AUTO_SPEED - -135) * eased;
          phaseRef.current += currentSpeed * dt;
          if (t >= 1) {
            introActiveRef.current = false;
            velocityRef.current = 0;
          }
        } else if (Math.abs(velocityRef.current) > 0.12) {
          phaseRef.current += velocityRef.current * dt;
          velocityRef.current *= Math.pow(0.08, dt);
        } else {
          velocityRef.current = 0;
          if (!hoveredRef.current) {
            phaseRef.current -= AUTO_SPEED * dt;
          }
        }
      }

      placeCards();
      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      last = performance.now();
    };

    document.addEventListener('visibilitychange', onVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [paused]);

  // Listeners táctiles + window tracking para que el deslizamiento en celular nunca se pierda
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const findTouch = (list: TouchList, id: number | null) => {
      if (id === null) return list[0] ?? null;
      for (let i = 0; i < list.length; i++) {
        if (list[i].identifier === id) return list[i];
      }
      return null;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const touch = e.touches[0];
      activeTouchIdRef.current = touch.identifier;
      activeGestureRef.current = 'touch';
      introActiveRef.current = false;
      hoveredRef.current = false;
      velocityRef.current = 0;
      startXRef.current = touch.clientX;
      startYRef.current = touch.clientY;
      lastXRef.current = touch.clientX;
      lastMoveTimeRef.current = performance.now();
      dragDistanceRef.current = 0;
      ring.classList.add('is-dragging');
    };

    const onTouchMove = (e: TouchEvent) => {
      if (activeGestureRef.current !== 'touch') return;
      const touch = findTouch(e.touches, activeTouchIdRef.current);
      if (!touch) return;

      const now = performance.now();
      const dx = touch.clientX - lastXRef.current;
      const dt = Math.max((now - lastMoveTimeRef.current) / 1000, 0.008);
      const totalMoved = Math.hypot(
        touch.clientX - startXRef.current,
        touch.clientY - startYRef.current
      );
      dragDistanceRef.current = Math.max(dragDistanceRef.current, totalMoved);

      if (dragDistanceRef.current <= 8) {
        lastXRef.current = touch.clientX;
        lastMoveTimeRef.current = now;
        return;
      }

      if (e.cancelable) {
        e.preventDefault();
      }

      const degDelta = dx * metricsRef.current.sensitivity;
      phaseRef.current += degDelta;

      const instantVel = Math.max(-190, Math.min(190, degDelta / dt));
      velocityRef.current = velocityRef.current * 0.55 + instantVel * 0.45;

      lastXRef.current = touch.clientX;
      lastMoveTimeRef.current = now;
    };

    const onTouchEnd = () => {
      if (activeGestureRef.current !== 'touch') return;
      activeGestureRef.current = null;
      activeTouchIdRef.current = null;
      ring.classList.remove('is-dragging');
    };

    ring.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      ring.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, []);

  // Soporte completo para mouse y emuladores con listeners en window (sin setPointerCapture para no robar clicks a las tarjetas)
  useEffect(() => {
    const onWindowPointerMove = (e: PointerEvent) => {
      if (activeGestureRef.current !== 'pointer') return;
      const now = performance.now();
      const dx = e.clientX - lastXRef.current;
      const dt = Math.max((now - lastMoveTimeRef.current) / 1000, 0.008);

      const totalMoved = Math.hypot(e.clientX - startXRef.current, e.clientY - startYRef.current);
      dragDistanceRef.current = Math.max(dragDistanceRef.current, totalMoved);
      if (dragDistanceRef.current <= 5) {
        lastXRef.current = e.clientX;
        lastMoveTimeRef.current = now;
        return;
      }

      const degDelta = dx * metricsRef.current.sensitivity;
      phaseRef.current += degDelta;

      const instantVel = Math.max(-180, Math.min(180, degDelta / dt));
      velocityRef.current = velocityRef.current * 0.6 + instantVel * 0.4;

      lastXRef.current = e.clientX;
      lastMoveTimeRef.current = now;
    };

    const onWindowPointerEnd = () => {
      if (activeGestureRef.current !== 'pointer') return;
      activeGestureRef.current = null;
      ringRef.current?.classList.remove('is-dragging');
    };

    window.addEventListener('pointermove', onWindowPointerMove);
    window.addEventListener('pointerup', onWindowPointerEnd);
    window.addEventListener('pointercancel', onWindowPointerEnd);

    return () => {
      window.removeEventListener('pointermove', onWindowPointerMove);
      window.removeEventListener('pointerup', onWindowPointerEnd);
      window.removeEventListener('pointercancel', onWindowPointerEnd);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || activeGestureRef.current === 'touch') return;
    activeGestureRef.current = 'pointer';
    introActiveRef.current = false;
    hoveredRef.current = false;
    velocityRef.current = 0;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    lastXRef.current = e.clientX;
    lastMoveTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
    ringRef.current?.classList.add('is-dragging');
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const dominant = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(dominant) < 2) return;
    introActiveRef.current = false;
    phaseRef.current -= dominant * 0.045;
    velocityRef.current = Math.max(-140, Math.min(140, -dominant * 0.7));
  };

  const handleCardClick = (item: WebsiteRef) => {
    if (dragDistanceRef.current > 12) return;
    onPreviewRef(item);
  };

  const ringCards = useMemo(
    () => Array.from({ length: RING_COUNT }, (_, i) => WEBSITE_REFS[i % WEBSITE_REFS.length]),
    []
  );

  return (
    <main ref={stageRef} className="stage">
      <div className="stage-bg" aria-hidden="true" />
      <div className="stage-fade-sides" aria-hidden="true" />

      <div ref={canvasRef} className="canvas">
        <nav className="cg-nav" aria-label="Menú principal">
          <button
            type="button"
            className="cg-nav-tab"
            aria-pressed={activeTab === 'incluye'}
            onClick={() => onOpenTab('incluye')}
          >
            Qué incluye
          </button>
          <button
            type="button"
            className="cg-nav-tab"
            aria-pressed={activeTab === 'beneficios'}
            onClick={() => onOpenTab('beneficios')}
          >
            ¿Cómo te sirve?
          </button>
          <button type="button" className="cg-btn-dark" onClick={() => onOpenTab('demo')}>
            Demo gratis
          </button>
        </nav>

        <div className="hero-stack">
          <h1 className="cg-h1">
            Landing Pages
            <br />
            <span className="cg-h1-accent">Desde $35.</span>
          </h1>

          <p className="cg-sub">
            Pago único sin mensualidades · Citas directo a WhatsApp · Entrega en 2–3 días
          </p>

          <p className="cg-demo-note">
            Escríbeme para crear una demo gratis y sin compromiso de tu negocio; solo pagas si decides publicarla.
          </p>

          <div className="cg-cta-row">
            <button type="button" className="cg-btn-lime" onClick={() => onOpenTab('incluye')}>
              Qué incluye
              <ArrowRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>

        <div
          ref={ringRef}
          className="v-ring"
          aria-label="Carrusel deslizable de referencias de landing pages"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') hoveredRef.current = true;
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') hoveredRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onWheel={handleWheel}
        >
          {ringCards.map((item, idx) => (
            <button
              key={`${item.id}-${idx}`}
              type="button"
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="v-card"
              onClick={() => handleCardClick(item)}
              aria-label={`Ver referencia: ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.alt}
                width={540}
                height={908}
                loading="eager"
                decoding="async"
                draggable={false}
                referrerPolicy="no-referrer"
              />
            </button>
          ))}
        </div>

        <p className="v-hint">Desliza para explorar · Toca un diseño para ampliarlo</p>
      </div>
    </main>
  );
});
