/**
 * Services Data
 *
 * Central configuration for all Alfred services.
 * Used by services hub and individual service pages.
 */

export interface Service {
    slug: string;
    name: string;
    shortDescription: string;
    fullDescription: string;
    emoji: string;
    category: 'mantenimiento' | 'limpieza' | 'documentos' | 'emergencia' | 'reparacion';
    forPersonas: boolean;
    forEmpresas: boolean;
    faqs: { question: string; answer: string }[];
    relatedSlugs: string[];
}

export const services: Service[] = [
    {
        slug: 'lavado',
        name: 'Lavado',
        shortDescription: 'Lavado exterior e interior para tu vehículo',
        fullDescription:
            'Servicio de lavado profesional para tu vehículo. Incluye lavado exterior, aspirado básico, y limpieza de vidrios. Disponible a domicilio o en puntos de servicio.',
        emoji: '🚿',
        category: 'limpieza',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿El lavado es a domicilio?',
                answer:
                    'Sí, puedes solicitar el servicio a domicilio o acudir a uno de nuestros puntos de servicio aliados.',
            },
            {
                question: '¿Cuánto demora el servicio?',
                answer: 'Un lavado básico toma aproximadamente 30-45 minutos dependiendo del tamaño del vehículo.',
            },
        ],
        relatedSlugs: ['polichado', 'aspirado-profundo'],
    },
    {
        slug: 'polichado',
        name: 'Polichado',
        shortDescription: 'Restaura el brillo original de la pintura',
        fullDescription:
            'Servicio de polichado profesional que restaura el brillo y protege la pintura de tu vehículo. Incluye corrección de rayones leves y aplicación de cera protectora.',
        emoji: '✨',
        category: 'limpieza',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿El polichado quita los rayones?',
                answer:
                    'El polichado puede remover rayones superficiales. Para rayones profundos se requiere latonería.',
            },
        ],
        relatedSlugs: ['lavado', 'latoneria-pintura'],
    },
    {
        slug: 'aspirado-profundo',
        name: 'Aspirado profundo',
        shortDescription: 'Limpieza completa del interior',
        fullDescription:
            'Aspirado profundo de todo el interior del vehículo: tapicería, alfombras, baúl, y espacios difíciles. Ideal para mantener tu carro impecable.',
        emoji: '💨',
        category: 'limpieza',
        forPersonas: true,
        forEmpresas: true,
        faqs: [],
        relatedSlugs: ['lavado', 'polichado'],
    },
    {
        slug: 'revision-tecnomecanica',
        name: 'Revisión tecnomecánica',
        shortDescription: 'Certificado de revisión técnico mecánica',
        fullDescription:
            'Agenda y realiza tu revisión técnico mecánica en centros autorizados. Te recordamos cuando esté próxima a vencer y te ayudamos a agendarla.',
        emoji: '📋',
        category: 'documentos',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Cada cuánto debo hacer la revisión?',
                answer:
                    'Vehículos nuevos: a los 6 años. Luego cada 2 años hasta los 10 años, y anualmente después.',
            },
        ],
        relatedSlugs: ['soat', 'mantenimiento-preventivo'],
    },
    {
        slug: 'soat',
        name: 'SOAT',
        shortDescription: 'Seguro Obligatorio de Accidentes de Tránsito',
        fullDescription:
            'Compra o renueva tu SOAT de forma fácil. Te recordamos cuando esté próximo a vencer y puedes comprarlo directamente desde la app.',
        emoji: '🛡️',
        category: 'documentos',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Puedo comprar el SOAT desde la app?',
                answer: 'Sí, puedes comprarlo directamente y recibirlo de forma digital.',
            },
        ],
        relatedSlugs: ['revision-tecnomecanica'],
    },
    {
        slug: 'latoneria-pintura',
        name: 'Latonería y pintura',
        shortDescription: 'Reparación de golpes y rayones',
        fullDescription:
            'Servicio completo de latonería y pintura para reparar golpes, rayones, abolladuras y daños en la carrocería. Talleres certificados con garantía.',
        emoji: '🔨',
        category: 'reparacion',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Tienen garantía los trabajos de latonería?',
                answer:
                    'Sí, todos los trabajos realizados en nuestra red tienen garantía respaldada por Alfred.',
            },
        ],
        relatedSlugs: ['polichado', 'mecanica-correctiva'],
    },
    {
        slug: 'cambio-de-aceite',
        name: 'Cambio de aceite',
        shortDescription: 'Cambio de aceite y filtro',
        fullDescription:
            'Servicio de cambio de aceite con lubricantes de calidad. Incluye cambio de filtro y revisión de niveles. Recordatorios automáticos según el kilometraje.',
        emoji: '🛢️',
        category: 'mantenimiento',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Cada cuántos kilómetros debo cambiar el aceite?',
                answer:
                    'Generalmente cada 5,000-10,000 km dependiendo del tipo de aceite y el vehículo. La app te lo recuerda.',
            },
        ],
        relatedSlugs: ['mantenimiento-preventivo', 'cambio-de-llantas'],
    },
    {
        slug: 'cambio-de-llantas',
        name: 'Cambio de llantas',
        shortDescription: 'Venta y montaje de llantas',
        fullDescription:
            'Llantas de todas las marcas a precios competitivos. Incluye montaje, balanceo y alineación. Disponible en nuestra red de proveedores.',
        emoji: '🛞',
        category: 'mantenimiento',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Incluye alineación y balanceo?',
                answer: 'Sí, el servicio completo incluye montaje, balanceo y alineación.',
            },
        ],
        relatedSlugs: ['cambio-de-aceite', 'mantenimiento-preventivo'],
    },
    {
        slug: 'gruas',
        name: 'Grúas',
        shortDescription: 'Servicio de grúa y asistencia en carretera',
        fullDescription:
            'Servicio de grúa 24/7 para cuando más lo necesitas. Asistencia en carretera, remolque, y traslado a taller. Incluido en algunos convenios.',
        emoji: '🚛',
        category: 'emergencia',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿El servicio es 24/7?',
                answer: 'Sí, el servicio de grúas está disponible las 24 horas, los 7 días de la semana.',
            },
        ],
        relatedSlugs: ['cambio-de-bateria', 'mecanica-correctiva'],
    },
    {
        slug: 'cambio-de-bateria',
        name: 'Cambio de batería',
        shortDescription: 'Diagnóstico y cambio de batería',
        fullDescription:
            'Diagnóstico del estado de tu batería y cambio si es necesario. Servicio a domicilio disponible. Baterías con garantía.',
        emoji: '🔋',
        category: 'emergencia',
        forPersonas: true,
        forEmpresas: true,
        faqs: [],
        relatedSlugs: ['gruas', 'mecanica-correctiva'],
    },
    {
        slug: 'mecanica-correctiva',
        name: 'Mecánica correctiva',
        shortDescription: 'Reparaciones mecánicas de todo tipo',
        fullDescription:
            'Servicio de reparación mecánica para todo tipo de fallas: motor, frenos, suspensión, transmisión, y más. Talleres certificados con garantía.',
        emoji: '🔧',
        category: 'reparacion',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Qué tipos de reparaciones incluye?',
                answer:
                    'Incluye reparaciones de motor, frenos, suspensión, transmisión, sistema eléctrico, y más.',
            },
        ],
        relatedSlugs: ['mantenimiento-preventivo', 'cambio-de-aceite'],
    },
    {
        slug: 'mantenimiento-preventivo',
        name: 'Mantenimiento preventivo',
        shortDescription: 'Plan de mantenimiento según kilometraje',
        fullDescription:
            'Planes de mantenimiento preventivo personalizados según el kilometraje de tu vehículo. Incluye todos los servicios recomendados por el fabricante.',
        emoji: '📅',
        category: 'mantenimiento',
        forPersonas: true,
        forEmpresas: true,
        faqs: [
            {
                question: '¿Cómo funciona el plan de mantenimiento?',
                answer:
                    'La app te recuerda el próximo servicio según el kilometraje y te permite agendarlo fácilmente.',
            },
        ],
        relatedSlugs: ['cambio-de-aceite', 'cambio-de-llantas', 'revision-tecnomecanica'],
    },
];

export function getServiceBySlug(slug: string): Service | undefined {
    return services.find((s) => s.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
    return service.relatedSlugs
        .map((slug) => getServiceBySlug(slug))
        .filter((s): s is Service => s !== undefined);
}

export function getServicesByCategory(category: string): Service[] {
    return services.filter((s) => s.category === category);
}
