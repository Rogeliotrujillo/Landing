export const WHATSAPP_NUMBER: string = '50768825710';

export type CatalogCategory = 'Todas' | 'Belleza' | 'Salud' | 'Servicios' | 'Marcas';

export interface WebsiteRef {
  id: string;
  title: string;
  category: Exclude<CatalogCategory, 'Todas'>;
  image: string;
  alt: string;
}

export const WEBSITE_REFS: WebsiteRef[] = [
  {
    id: 'ref-01',
    title: 'Agencia Digital Minimal',
    category: 'Marcas',
    image: '/assets/refs/ref-01.jpg',
    alt: 'Referencia de landing page minimalista para agencia digital',
  },
  {
    id: 'ref-02',
    title: 'Editorial Arte & Galería',
    category: 'Marcas',
    image: '/assets/refs/ref-02.jpg',
    alt: 'Referencia de landing page editorial de arte y catálogo visual',
  },
  {
    id: 'ref-03',
    title: 'Tienda Ropa & Marca',
    category: 'Marcas',
    image: '/assets/refs/ref-03.jpg',
    alt: 'Referencia de landing page para tienda de ropa y accesorios',
  },
  {
    id: 'ref-04',
    title: 'Nutrición & Infoproducto',
    category: 'Salud',
    image: '/assets/refs/ref-04.jpg',
    alt: 'Referencia de landing page para nutrición y programas digitales',
  },
  {
    id: 'ref-05',
    title: 'Portafolio Estudio Creativo',
    category: 'Marcas',
    image: '/assets/refs/ref-05.jpg',
    alt: 'Referencia de landing page para diseñador o marca personal',
  },
  {
    id: 'ref-06',
    title: 'Psicología & Terapia',
    category: 'Salud',
    image: '/assets/refs/ref-06.jpg',
    alt: 'Referencia de landing page para consulta psicológica y citas',
  },
  {
    id: 'ref-07',
    title: 'Plomería & Hogar',
    category: 'Servicios',
    image: '/assets/refs/ref-07.jpg',
    alt: 'Referencia de landing page para servicios de plomería y reparaciones',
  },
  {
    id: 'ref-08',
    title: 'Limpieza Profesional',
    category: 'Servicios',
    image: '/assets/refs/ref-08.jpg',
    alt: 'Referencia de landing page para servicio de limpieza exterior',
  },
  {
    id: 'ref-09',
    title: 'Electricista Industrial',
    category: 'Servicios',
    image: '/assets/refs/ref-09.jpg',
    alt: 'Referencia de landing page para servicios eléctricos profesionales',
  },
  {
    id: 'ref-10',
    title: 'Clínica Dental Premium',
    category: 'Salud',
    image: '/assets/refs/ref-10.jpg',
    alt: 'Referencia de landing page para clínica dental estética',
  },
  {
    id: 'ref-11',
    title: 'Odontología Moderna',
    category: 'Salud',
    image: '/assets/refs/ref-11.jpg',
    alt: 'Referencia de landing page para consultorio odontológico',
  },
  {
    id: 'ref-12',
    title: 'Consultorio Médico',
    category: 'Salud',
    image: '/assets/refs/ref-12.jpg',
    alt: 'Referencia de landing page para clínica médica y especialistas',
  },
  {
    id: 'ref-13',
    title: 'Estudio de Uñas Luxe',
    category: 'Belleza',
    image: '/assets/refs/ref-13.jpg',
    alt: 'Referencia de landing page oscura para salón de uñas',
  },
  {
    id: 'ref-14',
    title: 'Nail Art & Manicura',
    category: 'Belleza',
    image: '/assets/refs/ref-14.jpg',
    alt: 'Referencia de landing page fresca para estudio de nail art',
  },
  {
    id: 'ref-15',
    title: 'Salón & Peluquería',
    category: 'Belleza',
    image: '/assets/refs/ref-15.jpg',
    alt: 'Referencia de landing page elegante para salón de belleza',
  },
  {
    id: 'ref-16',
    title: 'Servicios Eléctricos Hogar',
    category: 'Servicios',
    image: '/assets/refs/ref-16.jpg',
    alt: 'Referencia de landing page para electricistas residenciales',
  },
  {
    id: 'ref-17',
    title: 'Técnico Eléctrico 24/7',
    category: 'Servicios',
    image: '/assets/refs/ref-17.jpg',
    alt: 'Referencia de landing page oscura para servicios eléctricos',
  },
  {
    id: 'ref-18',
    title: 'Instalaciones & Obras',
    category: 'Servicios',
    image: '/assets/refs/ref-18.jpg',
    alt: 'Referencia de landing page para contratista de instalaciones',
  },
];

export const INCLUDED_FEATURES: string[] = [
  'Diseño web moderno adaptado a tu marca',
  'Optimizada para PC y celular con carga rápida',
  'Tu negocio completo: servicios, fotos, mapa, reseñas, clientes, redes y contacto',
  'Formulario de cita conectado directo a tu WhatsApp',
  'Publicada en 2–3 días con link listo para compartir',
  'No es necesario mantenimiento ni mensualidades (alojada con herramientas profesionales sin costo)',
  'Sin login, sin apps, sin bases de datos',
];

export interface ShortBenefit {
  num: string;
  title: string;
  line: string;
}

export const SHORT_BENEFITS: ShortBenefit[] = [
  {
    num: '01',
    title: 'Menos preguntas repetidas',
    line: 'Tus precios, servicios y horarios visibles en un solo link.',
  },
  {
    num: '02',
    title: 'Más confianza al instante',
    line: 'Presencia profesional en Instagram, Google Maps y anuncios.',
  },
  {
    num: '03',
    title: 'Más citas por WhatsApp',
    line: 'El cliente envía sus datos listos para confirmar en un toque.',
  },
  {
    num: '04',
    title: 'Sin mensualidades ni técnico',
    line: 'Pagas desde $35 una sola vez (Yappy o tarjeta); no es necesario mantenimiento ni mensualidades.',
  },
];

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (WHATSAPP_NUMBER) {
    return `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}
