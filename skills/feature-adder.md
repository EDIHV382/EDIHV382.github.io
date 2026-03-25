# Skill: Feature Adder

## Propósito
Añadir nuevas funcionalidades y contenido al portfolio de forma declarativa y configurativa, sin modificar código complejo.

## Cuándo Usar
- Añadir nuevo proyecto al portfolio
- Actualizar experiencia laboral
- Agregar nueva skill/tecnología
- Crear sección dinámica

## Sistema de Configuración

### 1. Proyectos (projects.json)

#### Añadir proyecto:
```json
{
  "projects": [
    {
      "id": "mi-proyecto",
      "nombre": "Dashboard E-commerce",
      "descripcion": "Panel administrativo para gestión de productos con filtros en tiempo real y analytics.",
      "icon": "📊",
      "tecnologias": ["React", "TypeScript", "Redux", "Chart.js"],
      "github": "https://github.com/edihv382/dashboard-ecommerce",
      "demo": "https://dashboard-demo.vercel.app",
      "estado": "completed",
      "orden": 1,
      "fecha": "2024-11",
      "cliente": "Cliente enterprise B2B",
      "metricas": {
        "lcp": "0.8s",
        "lighthouse": "95",
        "productos": "10k+"
      }
    }
  ]
}
```

#### Campos obligatorios:
- `id`: string único (kebab-case)
- `nombre`: string (max 50 chars)
- `descripcion`: string (max 150 chars)
- `tecnologias`: array[] (min 1, max 6)
- `estado`: "completed" o "coming-soon"

#### Campos opcionales:
- `icon`: emoji o string
- `github`: URL
- `demo`: URL
- `orden`: number (para sorting)
- `fecha`: ISO date (YYYY-MM)
- `cliente`: string
- `metricas`: object

### 2. Experiencia (experience.json)

#### Añadir rol:
```json
{
  "experiencia": [
    {
      "id": "role-1",
      "titulo": "Frontend Developer Freelance",
      "empresa": "Proyectos independientes",
      "fecha_inicio": "2024-01",
      "fecha_fin": null,
      "actual": true,
      "descripcion": "Desarrollo de interfaces web para clientes internacionales.",
      "logros": [
        "Migración de jQuery a React para cliente SaaS",
        "Optimización de performance: 5s → 1.2s LCP",
        "Implementación de design system con Storybook"
      ],
      "tecnologias": ["React", "TypeScript", "Figma"],
      "ubicacion": "Remoto"
    }
  ]
}
```

#### Campos:
- `id`: string único
- `titulo`: string (rol/título)
- `empresa`: string
- `fecha_inicio`: ISO date
- `fecha_fin`: ISO date o null
- `actual`: boolean
- `descripcion`: string (1-2 líneas)
- `logros`: array[] (bullet points)
- `tecnologias`: array[]
- `ubicacion`: string

### 3. Skills (skills.json)

#### Añadir categoría:
```json
{
  "categorias": [
    {
      "id": "frontend",
      "nombre": "Frontend",
      "icon": "🖥️",
      "skills": [
        {
          "nombre": "React",
          "nivel": "advanced",
          "anos": 2,
          "proyectos": 15
        },
        {
          "nombre": "Vue",
          "nivel": "intermediate",
          "anos": 1.5,
          "proyectos": 8
        }
      ]
    }
  ]
}
```

#### Niveles:
- `beginner`: < 1 año
- `intermediate`: 1-2 años
- `advanced`: 2-4 años
- `expert`: 4+ años

### 4. Certificaciones (certifications.json)

#### Añadir certificación:
```json
{
  "certificaciones": [
    {
      "id": "cert-1",
      "nombre": "Meta Frontend Developer Professional Certificate",
      "emisor": "Coursera / Meta",
      "fecha": "2024-06",
      "url": "https://coursera.org/verify/XYZ123",
      "skills": ["React", "JavaScript", "Responsive Design"],
      "horas": 120
    }
  ]
}
```

## Implementación

### projects.js - Sistema de renderizado

```javascript
// src/js/projects.js

class ProjectsManager {
  constructor() {
    this.projects = [];
    this.container = document.querySelector('.projects-grid');
  }

  async load() {
    try {
      const response = await fetch('data/projects.json');
      const data = await response.json();
      this.projects = data.projects.sort((a, b) => a.orden - b.orden);
      this.render();
    } catch (error) {
      console.error('Error loading projects:', error);
    }
  }

  render() {
    if (!this.container) return;

    this.container.innerHTML = this.projects.map(project => {
      const isComingSoon = project.estado === 'coming-soon';
      
      return `
        <div class="project-card ${isComingSoon ? 'coming-soon' : ''}" data-project="${project.id}">
          <div class="project-header">
            <div class="project-icon">${project.icon || '🚀'}</div>
            ${isComingSoon ? '<span class="badge-soon">Próximamente</span>' : ''}
          </div>
          <div class="project-name">${project.nombre}</div>
          <p class="project-desc">${project.descripcion}</p>
          <div class="project-stack">
            ${project.tecnologias.map(tech => 
              `<span class="project-tech">${tech}</span>`
            ).join('')}
          </div>
          ${!isComingSoon && (project.github || project.demo) ? `
            <div class="project-links">
              ${project.github ? `
                <a href="${project.github}" target="_blank" rel="noopener" 
                   class="project-link" aria-label="Ver código">
                   &lt;/&gt;
                </a>
              ` : ''}
              ${project.demo ? `
                <a href="${project.demo}" target="_blank" rel="noopener" 
                   class="project-link" aria-label="Ver demo">
                   ↗
                </a>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  }
}

// Auto-init
const projectsManager = new ProjectsManager();
projectsManager.load();
```

### experience.js - Timeline dinámico

```javascript
// src/js/experience.js

class ExperienceManager {
  constructor() {
    this.experiences = [];
    this.container = document.querySelector('.timeline');
  }

  async load() {
    try {
      const response = await fetch('data/experience.json');
      const data = await response.json();
      this.experiences = data.experiencia;
      this.render();
    } catch (error) {
      console.error('Error loading experience:', error);
    }
  }

  render() {
    if (!this.container) return;

    const html = this.experiences.map(exp => {
      const fechaFin = exp.actual ? 'Presente' : exp.fecha_fin;
      const periodo = `${exp.fecha_inicio} — ${fechaFin}`;
      
      return `
        <div class="timeline-item" data-experience="${exp.id}">
          <div class="timeline-date">${periodo}</div>
          <div class="timeline-title">${exp.titulo}</div>
          <div class="timeline-company">${exp.empresa} · ${exp.ubicacion}</div>
          <p class="timeline-desc">${exp.descripcion}</p>
          ${exp.logros && exp.logros.length ? `
            <ul class="timeline-achievements">
              ${exp.logros.map(logro => `<li>${logro}</li>`).join('')}
            </ul>
          ` : ''}
          ${exp.tecnologias ? `
            <div class="timeline-tags">
              ${exp.tecnologias.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    this.container.innerHTML = html;
  }
}

const expManager = new ExperienceManager();
expManager.load();
```

## Flujo de Trabajo

### Añadir proyecto nuevo:

1. **Crea entrada en JSON:**
   ```json
   {
     "id": "nuevo-proyecto",
     "nombre": "Mi Proyecto",
     "descripcion": "Descripción clara...",
     "tecnologias": ["React", "Node.js"],
     "estado": "completed",
     "orden": 1
   }
   ```

2. **Guarda en `data/projects.json`**

3. **Recarga la página** → El proyecto se renderiza automáticamente

### Añadir experiencia:

1. **Crea entrada:**
   ```json
   {
     "id": "exp-1",
     "titulo": "Frontend Developer",
     "empresa": "Empresa X",
     "fecha_inicio": "2024-01",
     "actual": true,
     "logros": ["Logro 1", "Logro 2"]
   }
   ```

2. **Guarda en `data/experience.json`**

3. **Recarga** → Aparece en timeline

## Validación de Schema

### Validador básico:
```javascript
function validateProject(project) {
  const required = ['id', 'nombre', 'descripcion', 'tecnologias', 'estado'];
  const missing = required.filter(key => !project[key]);
  
  if (missing.length) {
    console.error('Campos faltantes:', missing);
    return false;
  }
  
  if (!['completed', 'coming-soon'].includes(project.estado)) {
    console.error('Estado inválido:', project.estado);
    return false;
  }
  
  return true;
}
```

## Bulk Operations

### Importar múltiples proyectos:
```javascript
// POST /api/projects (futuro)
const bulkImport = [
  { id: "p1", nombre: "Proyecto 1", ... },
  { id: "p2", nombre: "Proyecto 2", ... },
  { id: "p3", nombre: "Proyecto 3", ... }
];

// Orden automático
bulkImport.forEach((p, i) => p.orden = i + 1);
```

## Testing

### Test manual:
1. Añade proyecto con `estado: "coming-soon"`
2. Verifica badge "Próximamente"
3. Cambia a `estado: "completed"`
4. Verifica links github/demo

### Test automated (futuro):
```javascript
describe('ProjectsManager', () => {
  it('renders coming-soon badge', () => {
    const project = { estado: 'coming-soon', ... };
    const html = renderProject(project);
    expect(html).toContain('badge-soon');
  });
});
```

## Debugging

### Console commands:
```javascript
// Ver proyectos cargados
console.log(projectsManager.projects);

// Recargar datos
projectsManager.load();

// Ver errors
console.error('Projects load error:', error);
```

### Check fetch:
```javascript
fetch('data/projects.json')
  .then(r => r.json())
  .then(d => console.log('Projects:', d))
  .catch(e => console.error('Fetch error:', e));
```

---

**Skill Version:** 1.0
**Última actualización:** 2026-03-23
