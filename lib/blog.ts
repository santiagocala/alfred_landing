/**
 * Blog Data
 *
 * Placeholder blog posts for the Alfred marketing site.
 * In production, these would come from MDX files or a CMS.
 */

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    category: string;
    publishedAt: string;
    author: string;
    readTime: string;
    image?: string;
    relatedSlugs: string[];
}

export const blogPosts: BlogPost[] = [
    {
        slug: 'cuando-cambiar-aceite-carro',
        title: '¿Cada cuántos kilómetros debes cambiar el aceite de tu carro?',
        excerpt:
            'El cambio de aceite es uno de los mantenimientos más importantes para tu vehículo. Conoce cada cuánto hacerlo según tu tipo de auto.',
        content: `
El aceite de motor es la sangre de tu vehículo. Mantiene todas las piezas móviles lubricadas, reduce la fricción, y ayuda a disipar el calor. Pero, ¿cada cuánto deberías cambiarlo?

## La respuesta corta

Para la mayoría de los vehículos modernos, el intervalo recomendado es:

- **Aceite convencional:** Cada 5,000 km o 3 meses
- **Aceite sintético:** Cada 10,000-15,000 km o 6-12 meses
- **Aceite semi-sintético:** Cada 7,500-10,000 km

## Factores que afectan el intervalo

1. **Tipo de conducción:** Si conduces mucho en ciudad con arranques y paradas frecuentes, el aceite se desgasta más rápido.

2. **Clima:** En climas extremos (muy calientes o muy fríos), el aceite trabaja más duro.

3. **Edad del vehículo:** Los motores más antiguos generalmente necesitan cambios más frecuentes.

4. **Tipo de aceite:** El sintético dura más pero cuesta más. A largo plazo puede ser más económico.

## ¿Cómo saber cuándo es hora?

- Revisa el manual de tu vehículo
- Usa una app como Alfred que te envía recordatorios
- Revisa el nivel y color del aceite regularmente

## En Alfred te ayudamos

Con Alfred puedes:
- Recibir recordatorios automáticos según tu kilometraje
- Encontrar talleres cercanos con buenos precios
- Agendar tu cambio de aceite desde la app

¡Descarga la app y mantén tu carro feliz!
    `,
        category: 'mantenimiento',
        publishedAt: '2024-01-15',
        author: 'Equipo Alfred',
        readTime: '4 min',
        relatedSlugs: ['tipos-aceite-motor', 'mantenimiento-preventivo-guia'],
    },
    {
        slug: 'tipos-aceite-motor',
        title: 'Tipos de aceite de motor: ¿Cuál es el mejor para tu carro?',
        excerpt:
            'Sintético, semi-sintético, mineral... Hay muchas opciones. Te explicamos las diferencias para que elijas bien.',
        content: `
Cuando vas a cambiar el aceite de tu carro, te enfrentas a varias opciones. ¿Cuál es la mejor? Depende de tu vehículo y cómo lo usas.

## Tipos de aceite de motor

### 1. Aceite mineral (convencional)
- El más económico
- Ideal para motores antiguos
- Requiere cambios más frecuentes
- Bueno para kilometrajes bajos

### 2. Aceite semi-sintético
- Balance entre precio y rendimiento
- Mejor protección que el mineral
- Intervalos de cambio moderados
- La opción más popular

### 3. Aceite sintético
- La mejor protección
- Dura más entre cambios
- Ideal para motores modernos
- Perfecto para uso exigente

## ¿Cómo elegir?

1. **Consulta el manual:** Tu vehículo tiene especificaciones (5W-30, 10W-40, etc.)
2. **Considera tu uso:** ¿Ciudad o carretera? ¿Poco o mucho kilometraje?
3. **Piensa a largo plazo:** El sintético cuesta más pero dura más

## Nuestra recomendación

Para la mayoría de los conductores urbanos en Colombia, el aceite semi-sintético es una excelente opción. Ofrece buena protección a un precio razonable.

En Alfred trabajamos con talleres que usan aceites de calidad certificada. Agenda tu cambio desde la app.
    `,
        category: 'mantenimiento',
        publishedAt: '2024-01-10',
        author: 'Equipo Alfred',
        readTime: '5 min',
        relatedSlugs: ['cuando-cambiar-aceite-carro', 'mantenimiento-preventivo-guia'],
    },
    {
        slug: 'mantenimiento-preventivo-guia',
        title: 'Guía completa de mantenimiento preventivo para tu carro',
        excerpt:
            'El mantenimiento preventivo puede ahorrarte miles de pesos en reparaciones. Aquí está todo lo que debes saber.',
        content: `
El mantenimiento preventivo es como ir al médico: mejor prevenir que curar. Un carro bien cuidado dura más, gasta menos, y te evita sorpresas costosas.

## ¿Qué es el mantenimiento preventivo?

Son todos los servicios programados que debes hacerle a tu carro según el kilometraje o el tiempo, antes de que algo falle.

## Checklist de mantenimiento

### Cada 5,000 - 10,000 km
- Cambio de aceite y filtro
- Revisión de niveles de líquidos
- Inspección de frenos
- Revisión de llantas

### Cada 20,000 - 30,000 km
- Cambio de filtro de aire
- Revisión de correas
- Alineación y balanceo
- Revisión de batería

### Cada 50,000 - 60,000 km
- Cambio de líquido de frenos
- Cambio de bujías
- Revisión de suspensión
- Cambio de correa de accesorios

### Cada 100,000 km
- Cambio de correa de distribución (si aplica)
- Revisión profunda del motor
- Cambio de líquido de transmisión

## Beneficios del mantenimiento preventivo

1. **Ahorro:** Evitas reparaciones costosas
2. **Seguridad:** Tu carro responde cuando lo necesitas
3. **Valor:** Mantiene el valor de reventa
4. **Rendimiento:** Mejor desempeño y consumo

## Con Alfred es fácil

La app de Alfred te envía recordatorios según tu kilometraje, te muestra qué servicios necesitas, y te conecta con talleres de confianza.

¡Descarga la app y empieza a cuidar tu carro!
    `,
        category: 'mantenimiento',
        publishedAt: '2024-01-05',
        author: 'Equipo Alfred',
        readTime: '6 min',
        relatedSlugs: ['cuando-cambiar-aceite-carro', 'tipos-aceite-motor'],
    },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(post: BlogPost): BlogPost[] {
    return post.relatedSlugs
        .map((slug) => getBlogPostBySlug(slug))
        .filter((p): p is BlogPost => p !== undefined);
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
    return blogPosts.filter((post) => post.category === category);
}
