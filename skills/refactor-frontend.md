# Skill: Refactor Frontend

## Propósito
Refactorizar código frontend legacy (HTML/CSS/JS monolítico) hacia una arquitectura modular, mantenible y escalable.

## Cuándo Usar
- Archivo HTML > 500 líneas con CSS/JS inline
- Lógica de negocio mezclada con vista
- Código duplicado o copiado
- Difícil añadir nuevas features

## Workflow

### 1. Análisis del Código Legacy

```bash
# Identificar secciones principales
grep -n "<section" index.html
grep -n "<style" index.html
grep -n "<script" index.html
```

### 2. Separación por Capas

**HTML (estructura):**
- Extraer solo markup semántico
- Mantener IDs y clases para CSS/JS
- Eliminar estilos inline

**CSS (presentación):**
- Variables → `variables.css`
- Componentes → `components.css`
- Layout/global → `main.css`

**JavaScript (comportamiento):**
- Utilidades puras → `utils.js`
- Feature logic → módulo específico
- Event handlers → `app.js`

### 3. Estructura Resultante

```
src/
├── index.html         # Solo estructura
├── css/
│   ├── variables.css  # Custom properties
│   ├── components.css # Estilos por componente
│   └── main.css       # Layout y resets
└── js/
    ├── app.js         # Init + events
    ├── projects.js    # Feature: proyectos
    └── utils.js       # Helpers reutilizables
```

### 4. Comandos de Refactorización

#### Extraer CSS a archivo:
```bash
# Copiar bloque CSS de index.html a components.css
# Reemplazar con link externo
<link rel="stylesheet" href="css/components.css" />
```

#### Extraer JS a módulo:
```html
<!-- Antes -->
<script>
  // 200 líneas de código...
</script>

<!-- Después -->
<script src="js/app.js" defer></script>
<script src="js/projects.js" defer></script>
```

### 5. Validación

```bash
# Verificar que todos los links existen
ls src/css/
ls src/js/

# Testear en navegador
# Abrir src/index.html y verificar:
# - Estilos cargan correctamente
# - JS ejecuta sin errores (F12 Console)
# - Animaciones funcionan
# - Responsive se mantiene
```

## Reglas de Oro

1. **No romper funcionalidad existente**: Mantener misma UX
2. **IDs únicos**: No duplicar `id="..."`
3. **Clases consistentes**: Mismo naming convention
4. **Defer en scripts**: `<script src="..." defer>`
5. **Mobile-first**: Media queries de min-width

## Anti-patrones a Evitar

❌ CSS inline en HTML
❌ IDs duplicados
❌ selectores anidados > 3 niveles
❌ `!important` en CSS
❌ funciones > 50 líneas en JS
❌ variables globales sin const/let

## Ejemplo Práctico

### Antes (monolithic):
```html
<style>
  .hero { background: #0a0a0f; }
  .btn { padding: 1rem 2rem; }
</style>

<div class="hero">
  <button class="btn" onclick="alert('click')">CTA</button>
</div>

<script>
  function handleScroll() { /* 100 líneas */ }
  function animateHero() { /* 80 líneas */ }
</script>
```

### Después (modular):
```html
<!-- index.html -->
<link rel="stylesheet" href="css/components.css" />
<div class="hero">
  <button class="btn" id="hero-cta">CTA</button>
</div>
<script src="js/app.js" defer></script>
```

```css
/* css/components.css */
.hero { background: var(--bg); }
.btn { padding: 1rem 2rem; cursor: pointer; }
```

```javascript
// js/app.js
document.getElementById('hero-cta').addEventListener('click', () => {
  // handler limpio
});
```

## Herramientas

- **Prettier**: Formateo automático
- **Stylelint**: Linting CSS
- **ESLint**: Linting JavaScript
- **Browser DevTools**: Debug en tiempo real

## Output Esperado

- HTML: < 200 líneas (solo estructura)
- CSS modular por componente
- JS en funciones < 30 líneas
- 0 errores en console
- Lighthouse score > 90

---

**Skill Version:** 1.0
**Última actualización:** 2026-03-23
