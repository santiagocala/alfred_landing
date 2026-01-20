# Content Guide

How to add and edit content on the Alfred marketing site.

## Adding a New Service

### 1. Add to Services Data

Edit `/lib/services.ts` and add a new entry to the `services` array:

```typescript
{
  slug: 'nuevo-servicio',           // URL-friendly name
  name: 'Nuevo Servicio',           // Display name
  shortDescription: 'Descripción corta para cards',
  fullDescription: 'Descripción completa para la página del servicio...',
  emoji: '🔧',                       // Icon (or replace with component)
  category: 'mantenimiento',         // mantenimiento | limpieza | documentos | emergencia | reparacion
  forPersonas: true,                 // Available for individuals?
  forEmpresas: true,                 // Available for businesses?
  faqs: [
    {
      question: '¿Pregunta frecuente?',
      answer: 'Respuesta detallada...',
    },
  ],
  relatedSlugs: ['servicio-1', 'servicio-2'], // Related service slugs
}
```

### 2. Done!

The service will automatically:
- Appear in the services hub
- Have its own page at `/servicios/[slug]`
- Include FAQs with JSON-LD schema
- Link to related services

## Adding a Blog Post

### 1. Add to Blog Data

Edit `/lib/blog.ts` and add a new entry to the `blogPosts` array:

```typescript
{
  slug: 'titulo-del-articulo',       // URL-friendly
  title: 'Título del Artículo',
  excerpt: 'Resumen corto para la lista (2-3 oraciones)...',
  content: `
El contenido completo del artículo...

## Subtítulo

Párrafos de texto...

- Lista de puntos
- Otro punto

1. Lista numerada
2. Segundo item
  `,
  category: 'mantenimiento',         // Category for filtering
  publishedAt: '2024-01-20',         // ISO date
  author: 'Equipo Alfred',
  readTime: '5 min',
  relatedSlugs: ['otro-articulo'],   // Related post slugs
}
```

### 2. Content Formatting

The content supports basic markdown:

- `## Heading 2`
- `### Heading 3`
- `- Bullet lists`
- `1. Numbered lists`
- Paragraphs separated by blank lines

### 3. Done!

The post will automatically:
- Appear in the blog list
- Have its own page at `/blog/[slug]`
- Include Article JSON-LD schema
- Link to related posts

## Future: MDX Support

For more complex content needs, you can set up full MDX support:

### 1. Install Dependencies

```bash
npm install next-mdx-remote rehype-highlight rehype-slug remark-gfm
```

### 2. Create MDX Files

Add files to `/content/blog/` or `/content/services/`:

```
/content
  /blog
    mi-articulo.mdx
  /services
    lavado.mdx
```

### 3. MDX Frontmatter

```mdx
---
title: "Título del Artículo"
excerpt: "Descripción corta..."
category: "mantenimiento"
publishedAt: "2024-01-20"
---

# Contenido

Tu contenido en **markdown** completo con JSX si necesitas.

<CustomComponent prop="value" />
```

## Editing Existing Content

### Update Service Info
Edit `/lib/services.ts` → find the service by `slug` → update fields

### Update Blog Post
Edit `/lib/blog.ts` → find the post by `slug` → update fields

### Update FAQs
Edit the `faqs` array in the respective service or page component

## Images in Content

For blog posts with images:

1. Add images to `/public/assets/blog/`
2. Reference in content:
   ```markdown
   ![Alt text](/assets/blog/my-image.jpg)
   ```

## SEO Tips

- Keep titles under 60 characters
- Keep descriptions under 160 characters
- Use relevant keywords naturally
- Include internal links to services
- FAQs help with featured snippets
