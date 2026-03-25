# Skill: Optimización Web

## Propósito
Optimizar sitios web en performance, SEO y accesibilidad (a11y) para mejorar UX y ranking en buscadores.

## Cuándo Usar
- Lighthouse score < 80
- Tiempo de carga > 3s
- Sin meta tags SEO
- Problemas de accesibilidad

## Dimensiones

### 1. Performance (Core Web Vitals)

#### Optimizar imágenes:
```html
<!-- Antes -->
<img src="hero.jpg" alt="Hero" />

<!-- Después -->
<img src="hero.webp" alt="Hero" width="1200" height="630" loading="lazy" />
```

#### Minificar CSS/JS:
```bash
# En producción usar minified
<link rel="stylesheet" href="css/main.min.css" />
<script src="js/app.min.js" defer></script>
```

#### Critical CSS inline:
```html
<head>
  <style>
    /* CSS above-the-fold */
    body { font-family: sans-serif; }
    #hero { min-height: 100vh; }
  </style>
  <link rel="preload" href="css/main.css" as="style" onload="this.onload=null;this.rel='stylesheet'" />
</head>
```

#### Lazy loading nativo:
```html
<img src="project.jpg" loading="lazy" alt="Proyecto" />
<iframe src="..." loading="lazy"></iframe>
```

### 2. SEO (Search Engine Optimization)

#### Meta tags esenciales:
```html
<head>
  <title>Eduardo Hernández — Frontend Developer</title>
  <meta name="description" content="Portfolio de Eduardo Hernández, Frontend Developer especializado en React y Vue" />
  <meta name="keywords" content="frontend, react, vue, javascript, portfolio" />
  <meta name="author" content="Eduardo Hernández Villagómez" />
  
  <!-- Open Graph -->
  <meta property="og:title" content="Eduardo Hernández — Frontend Developer" />
  <meta property="og:description" content="Portfolio y proyectos..." />
  <meta property="og:image" content="https://edihv382.github.io/PAGES/og-image.jpg" />
  <meta property="og:url" content="https://edihv382.github.io/PAGES" />
  <meta property="og:type" content="website" />
  
  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Eduardo Hernández — Frontend Developer" />
  <meta name="twitter:description" content="Portfolio y proyectos..." />
  
  <!-- Canonical -->
  <link rel="canonical" href="https://edihv382.github.io/PAGES" />
  
  <!-- Favicon -->
  <link rel="icon" href="favicon.ico" sizes="any" />
  <link rel="icon" href="icon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="apple-touch-icon.png" />
</head>
```

#### Schema.org markup:
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Eduardo Hernández Villagómez",
  "url": "https://edihv382.github.io/PAGES",
  "image": "https://edihv382.github.io/PAGES/avatar.jpg",
  "jobTitle": "Frontend Developer",
  "worksFor": {
    "@type": "Organization",
    "name": "Freelance"
  },
  "sameAs": [
    "https://github.com/edihv382",
    "https://linkedin.com/in/eduhv"
  ]
}
</script>
```

### 3. Accesibilidad (a11y)

#### HTML semántico:
```html
<!-- Antes -->
<div class="header">
  <div class="nav">
    <div class="logo">EHV</div>
    <div class="link">Inicio</div>
  </div>
</div>

<!-- Después -->
<header>
  <nav aria-label="Navegación principal">
    <a href="/" class="logo" aria-label="Inicio">EHV</a>
    <ul>
      <li><a href="#hero">Inicio</a></li>
      <li><a href="#about">Sobre mí</a></li>
    </ul>
  </nav>
</header>
```

#### Atributos ARIA:
```html
<button aria-label="Abrir menú" aria-expanded="false" class="hamburger">
  <span aria-hidden="true"></span>
</button>

<div role="alert" aria-live="polite">
  Mensaje de éxito
</div>
```

#### Contraste de color:
```css
/* Verificar ratio WCAG AA (4.5:1 texto normal) */
--text: #e2e8f0;     /* Ratio 12.6:1 sobre #0a0a0f ✅ */
--muted: #64748b;    /* Ratio 5.7:1 sobre #0a0a0f ✅ */
```

#### Focus visible:
```css
:focus {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

:focus:not(:focus-visible) {
  outline: none;
}
```

#### Skip link:
```html
<a href="#main" class="skip-link">Saltar al contenido</a>

<style>
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: var(--accent);
  color: white;
  padding: 8px;
  z-index: 100;
}
.skip-link:focus {
  top: 0;
}
</style>
```

### 4. Responsive

#### Viewport meta:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
```

#### Mobile-first breakpoints:
```css
/* Base: mobile */
.container { padding: 1rem; }

/* Tablet */
@media (min-width: 768px) {
  .container { padding: 2rem; }
}

/* Desktop */
@media (min-width: 1024px) {
  .container { padding: 4rem; max-width: 1100px; }
}
```

#### Touch targets:
```css
/* Mínimo 44x44px para touch */
.btn {
  min-width: 44px;
  min-height: 44px;
  padding: 0.75rem 1.5rem;
}
```

## Checklist de Optimización

### Performance
- [ ] Imágenes en WebP/AVIF
- [ ] Lazy loading en imágenes below-fold
- [ ] CSS crítico inline
- [ ] JS con defer/async
- [ ] Preload de fuentes críticas
- [ ] Minificar en producción
- [ ] Lighthouse Performance > 90

### SEO
- [ ] Title único y descriptivo
- [ ] Meta description (150-160 chars)
- [ ] Open Graph tags
- [ ] Twitter Card tags
- [ ] Schema.org markup
- [ ] Canonical URL
- [ ] Sitemap.xml
- [ ] robots.txt configurado

### Accesibilidad
- [ ] HTML semántico (header, nav, main, section, footer)
- [ ] Atributos alt en imágenes
- [ ] ARIA labels donde sea necesario
- [ ] Contraste WCAG AA
- [ ] Focus visible
- [ ] Skip link
- [ ] Navegación por teclado
- [ ] Lighthouse Accessibility > 90

### Responsive
- [ ] Viewport meta tag
- [ ] Mobile-first CSS
- [ ] Touch targets 44px mínimo
- [ ] Texto legible sin zoom
- [ ] Sin scroll horizontal
- [ ] Test en 3 devices

## Comandos de Validación

```bash
# Lighthouse CLI
lighthouse https://edihv382.github.io/PAGES --output html

# WAVE (browser extension)
# Instalar: https://wave.webaim.org/extension/

# axe DevTools
# Instalar: https://www.deque.com/axe/devtools/

# Validador W3C
# https://validator.w3.org/
```

## Herramientas

- **Lighthouse**: Audit automático
- **PageSpeed Insights**: Core Web Vitals
- **WAVE**: Accesibilidad visual
- **web.dev**: Guía personalizada
- **Squoosh**: Optimizar imágenes
- **CSSO**: Minificar CSS
- **Terser**: Minificar JS

## Métricas Objetivo

| Métrica | Objetivo |
|---------|----------|
| LCP (Largest Contentful Paint) | < 2.5s |
| FID (First Input Delay) | < 100ms |
| CLS (Cumulative Layout Shift) | < 0.1 |
| Lighthouse Performance | > 90 |
| Lighthouse Accessibility | > 90 |
| Lighthouse SEO | > 90 |
| Lighthouse Best Practices | > 90 |

---

**Skill Version:** 1.0
**Última actualización:** 2026-03-23
