# AGENTS.md - Guía de Desarrollo para Portfolio EHV

## 📁 Estructura del Proyecto

```
PAGES/
├── AGENTS.md              # Este archivo
├── skills/                # Skills para opencode
│   ├── refactor-frontend.md
│   ├── optimization-web.md
│   ├── content-creator.md
│   └── feature-adder.md
├── src/                   # Código fuente modularizado
│   ├── index.html         # HTML principal
│   ├── css/
│   │   ├── variables.css  # CSS custom properties (tema)
│   │   ├── components.css # Estilos de componentes
│   │   └── main.css       # Estilos globales y layout
│   ├── js/
│   │   ├── app.js         # Lógica principal
│   │   ├── projects.js    # Sistema de proyectos dinámicos
│   │   └── utils.js       # Utilidades (scroll, reveal, etc.)
│   └── data/
│       └── projects.json  # Configuración de proyectos
└── index.html             # Backup versión original (legacy)
```

## 🎯 Cómo Añadir Nuevos Proyectos

Los proyectos se gestionan desde `src/data/projects.json`. Para añadir un nuevo proyecto:

### 1. Edita `projects.json`

```json
{
  "projects": [
    {
      "id": "proyecto-1",
      "nombre": "Mi Proyecto",
      "descripcion": "Descripción del proyecto...",
      "icon": "🚀",
      "tecnologias": ["React", "TypeScript", "Node.js"],
      "github": "https://github.com/usuario/repo",
      "demo": "https://demo.com",
      "estado": "completed",
      "orden": 1
    }
  ]
}
```

### 2. Campos disponibles

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `id` | string | Identificador único (slug) |
| `nombre` | string | Nombre del proyecto |
| `descripcion` | string | Descripción corta (max 150 chars) |
| `icon` | string | Emoji o ícono para el proyecto |
| `tecnologias` | array[] | Lista de tecnologías usadas |
| `github` | string | URL del repositorio (opcional) |
| `demo` | string | URL de demo en producción (opcional) |
| `estado` | string | `completed` o `coming-soon` |
| `orden` | number | Orden de visualización (1 = primero) |

### 3. Recarga la página

Los proyectos se renderizan automáticamente desde `projects.js`.

---

## 🎨 Cómo Añadir Nueva Sección

### 1. Crea el HTML en `src/index.html`

```html
<section id="nueva-seccion">
  <div class="container">
    <p class="section-label reveal">Label</p>
    <h2 class="section-title reveal">Título</h2>
    <div class="section-divider reveal"></div>
    
    <!-- Contenido -->
  </div>
</section>
```

### 2. Añade estilos en `src/css/components.css`

```css
#nueva-seccion {
  background: var(--bg2);
  padding: 6rem 4rem;
}
```

### 3. Registra en navegación (`nav-links`)

```html
<li><a href="#nueva-seccion">Nueva Sección</a></li>
```

---

## 📝 Convenciones de Código

### HTML
- IDs en kebab-case: `#hero`, `#about`, `#skills`
- Clases semánticas: `.hero-content`, `.skill-group`, `.project-card`
- Atributos `reveal` para animaciones scroll

### CSS
- Variables CSS en `variables.css` con prefijo `--`
- BEM ligero: `.block-element` o `.block__element`
- Mobile-first en media queries

### JavaScript
- Funciones puras en `utils.js`
- Event listeners centralizados en `app.js`
- Datos externos en `projects.js`

---

## 🚀 Flujo de Trabajo

### Para añadir contenido:
1. **Proyecto nuevo** → Edita `projects.json`
2. **Skill nueva** → Añade en `#skills` HTML + CSS
3. **Experiencia** → Añade `.timeline-item` en `#experience`
4. **Tecnología** → Añade `.skill-tag` en el grupo correspondiente

### Para modificar estilos:
1. Colores/typografía → `variables.css`
2. Componentes específicos → `components.css`
3. Layout global → `main.css`

### Para añadir funcionalidad:
1. Utilidad reutilizable → `utils.js`
2. Lógica de feature → módulo específico en `js/`
3. Event handler → `app.js`

---

## 🛠️ Skills Disponibles

| Skill | Archivo | Propósito |
|-------|---------|-----------|
| Refactor Frontend | `skills/refactor-frontend.md` | Modularizar HTML/CSS/JS legacy |
| Optimización Web | `skills/optimization-web.md` | SEO, performance, accesibilidad |
| Content Creator | `skills/content-creator.md` | Copywriting profesional |
| Feature Adder | `skills/feature-adder.md` | Añadir features vía configuración |

---

## 📊 Deploy en GitHub Pages

### Manual (recomendado):
1. Sube solo el contenido de `src/` a tu repositorio
2. En GitHub → Settings → Pages
3. Source: `/ (root)`
4. Tu sitio estará en `https://usuario.github.io/repo`

### La carpeta `src/` contiene todo lo necesario para producción.

---

## 🎨 Tema y Personalización

Edita `src/css/variables.css` para cambiar:

```css
:root {
  --bg:        #0a0a0f;      /* Fondo principal */
  --accent:    #6366f1;      /* Color primario */
  --accent2:   #22d3ee;      /* Color secundario */
  --text:      #e2e8f0;      /* Texto principal */
  /* ... */
}
```

---

## ✅ Checklist para Nuevas Features

- [ ] HTML semántico y accesible
- [ ] Clases con convención consistente
- [ ] Estilos en archivo correcto
- [ ] JavaScript modularizado
- [ ] Responsive (mobile-first)
- [ ] Animaciones con clase `.reveal`
- [ ] Test en 3 viewports (mobile, tablet, desktop)

---

**Última actualización:** 2026-03-23
**Autor:** Eduardo Hernández Villagómez
