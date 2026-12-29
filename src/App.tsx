import React, { useCallback, useMemo, useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { InfoModal, type ModalTab } from './components/InfoModal';
import { buildWhatsAppUrl, type WebsiteRef } from './data/catalog';

export default function App() {
  const [activeTab, setActiveTab] = useState<ModalTab | null>(null);
  const [previewItem, setPreviewItem] = useState<WebsiteRef | null>(null);

  const handleClose = useCallback(() => setActiveTab(null), []);
  const isOverlayOpen = Boolean(activeTab || previewItem);

  const quickWhatsAppUrl = useMemo(
    () =>
      buildWhatsAppUrl(
        'Hola, quiero información y mi demo gratis de landing page desde $35 pago único.'
      ),
    []
  );

  return (
    <>
      <HeroSection
        activeTab={activeTab}
        paused={isOverlayOpen}
        onOpenTab={setActiveTab}
        onPreviewRef={setPreviewItem}
      />

      <a
        href={quickWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="v-wa"
        aria-label="Escribir por WhatsApp"
      >
        <svg viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
          <path d="M16.02 3C9.39 3 4 8.38 4 15.01c0 2.11.55 4.18 1.6 6L4 29l8.18-1.56a12.01 12.01 0 0 0 3.84.63C22.65 28.07 28 22.69 28 16.06 28 9.43 22.65 3 16.02 3Zm0 22.88c-1.26 0-2.5-.24-3.65-.71l-.26-.11-4.85.93.92-4.73-.17-.28a9.82 9.82 0 0 1-1.5-5.22c0-5.41 4.4-9.81 9.82-9.81 5.42 0 9.81 4.4 9.81 9.81 0 5.41-4.4 10.12-10.12 10.12Zm5.38-7.36c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.96-.93 1.15-.17.2-.34.22-.64.07-.29-.15-1.24-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.04-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.6-.91-2.19-.24-.58-.49-.5-.66-.51h-.56c-.2 0-.51.07-.78.37-.27.29-1.03 1-1.03 2.45 0 1.45 1.05 2.85 1.2 3.04.15.2 2.07 3.16 5.01 4.43.7.3 1.25.48 1.67.62.7.22 1.34.19 1.85.12.56-.08 1.74-.71 1.98-1.4.24-.69.24-1.28.17-1.4-.07-.12-.27-.2-.56-.34Z" />
        </svg>
      </a>

      <InfoModal
        activeTab={activeTab}
        onClose={handleClose}
        previewItem={previewItem}
        onPreviewItem={setPreviewItem}
      />
    </>
  );
}
