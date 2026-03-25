# Skill: Content Creator

## Propósito
Crear contenido profesional, persuasivo y optimizado para portfolios personales, landing pages y documentación técnica.

## Cuándo Usar
- Secciones "Sobre mí" vacías o genéricas
- Descripciones de proyectos poco claras
- Falta de copywriting en CTAs
- Contenido técnico que necesita claridad

## Tipos de Contenido

### 1. Hero Section (Above-the-fold)

#### Estructura AIDA:
```
Attention → Interés en 3 segundos
Interest → Relevancia para el visitante
Desire → Mostrar valor único
Action → CTA claro
```

#### Ejemplo:
```html
<!-- Antes -->
<h1>Soy Eduardo Hernández</h1>
<p>Desarrollador web</p>
<a href="#projects">Ver proyectos</a>

<!-- Después (AIDA) -->
<h1>Construyo interfaces que importan</h1>
<p class="hero-tag">Frontend Developer & ISC Student</p>
<p>Ingeniero en Sistemas especializado en React y Vue. 
   Transformo diseños en experiencias digitales de alto rendimiento.</p>
<a href="#projects" class="btn-primary">Ver proyectos →</a>
```

#### Fórmulas de Headline:
- **Resultado + Tiempo**: "Interfaces escalables en semanas, no meses"
- **Problema + Solución**: "¿UX compleja? La simplifico con código limpio"
- **Autoridad + Nicho**: "Frontend Developer para startups SaaS"

### 2. Sobre Mí / About

#### Estructura PAS:
```
Problem → Problema que resuelves
Agitation → Consecuencias del problema
Solution → Tu solución única
```

#### Ejemplo:
```html
<!-- Antes -->
<p>Soy estudiante de Ingeniería en Sistemas. Me gusta programar.</p>

<!-- Después (PAS) -->
<p>¿Tu producto necesita una interfaz que convierta visitantes en usuarios? 
   Construyo experiencias digitales que combinan diseño atractivo con 
   arquitectura técnica sólida. Especializado en React y Vue, transformo 
   requisitos complejos en interfaces intuitivas.</p>
```

#### Elementos clave:
- **Autoridad**: "Ingeniero en Sistemas", "X años de experiencia"
- **Especialización**: "Frontend", "React/Vue", "APIs REST"
- **Soft skills**: "Autodidacta", "Trabajo en equipo", "Agile"
- **Disponibilidad**: "Disponible para proyectos remotos"
- **Inglés**: "B1 · Técnico"

### 3. Proyectos / Case Studies

#### Estructura STAR:
```
Situation → Contexto del proyecto
Task → Tu responsabilidad
Action → Tecnologías y enfoque
Result → Outcome medible
```

#### Template:
```markdown
## [Nombre del Proyecto]

**Desafío:** [Problema que resolvo]

**Mi rol:** [Tu responsabilidad específica]

**Stack:** [Tecnologías clave]

**Solución:** [Cómo lo abordé]

**Resultado:** [Impacto/métrica si hay]
```

#### Ejemplo real:
```markdown
## Dashboard E-commerce

**Desafío:** El cliente necesitaba un dashboard para gestionar 10k+ productos con filtros en tiempo real.

**Mi rol:** Frontend lead, responsable de arquitectura React y optimización de performance.

**Stack:** React, TypeScript, Redux Toolkit, TanStack Query, Chart.js

**Solución:** Implementé virtualización de listas, caching con React Query y lazy loading de componentes.

**Resultado:** Tiempo de carga reducido de 4s a 0.8s. 95 Lighthouse score.
```

### 4. Skills / Tecnologías

#### Evitar listas planas:
```html
<!-- Antes -->
Skills: HTML, CSS, JavaScript, React, Vue, Node.js

<!-- Después (agrupado por valor) -->
Frontend: React, Vue, Nuxt.js, TypeScript
Backend: Node.js, FastAPI, ASP.NET MVC
Tools: Docker, AWS, Git, Figma
Methodologies: Scrum, MVC, Clean Architecture
```

#### Añadir contexto:
```markdown
**React** · 2 años · 15 proyectos production
**Vue** · 1.5 años · 8 proyectos freelance
**TypeScript** · 1 año · Tipado estático en proyectos enterprise
```

### 5. Call-to-Action (CTA)

#### Fórmulas efectivas:
- **Verbo + Beneficio**: "Comienza tu proyecto →"
- **Urgencia suave**: "Disponible para Q2 2026"
- **Prueba social**: "Únete a 20+ clientes satisfechos"
- **Reducción de riesgo**: "Consulta gratis · Sin compromiso"

#### Ejemplos:
```html
<!-- Genérico -->
<a href="#contact">Contactar</a>

<!-- Persuasivo -->
<a href="#contact" class="btn-primary">
  Hablemos de tu proyecto →
</a>
<p class="microcopy">Respuesta en 24-48h · Presupuesto sin costo</p>
```

### 6. Experiencia / Timeline

#### Formato PAR:
```
Problem → Qué problema tenía la empresa
Action → Qué hiciste específicamente
Result → Qué se logró (métrica si hay)
```

#### Ejemplo:
```markdown
## Frontend Developer · Empresa X

**2024 - Presente**

- Lideré migración de jQuery a React, reduciendo deuda técnica en 60%
- Implementé CI/CD con GitHub Actions, deploy en 5 minutos
- Mentore a 2 desarrolladores junior en code reviews
```

## Tone of Voice

### Para portfolios técnicos:
- **Profesional pero accesible**: Técnico sin jargon excesivo
- **Concreto**: Evitar adjetivos vacíos ("apasionado", "creativo")
- **Resultados**: Enfocar en outcomes, no features
- **Auténtico**: Sonar como tú, no como corporate

### Evitar:
❌ "Soy un desarrollador apasionado y creativo"
❌ "Me encanta aprender cosas nuevas"
❌ "Trabajo en equipo y soy proactivo"

### Usar:
✅ "2 años construyendo productos SaaS B2B"
✅ "Reduje carga de página de 5s a 1.2s"
✅ "Stack principal: React, TypeScript, Node.js"

## SEO Copywriting

### Keywords para Frontend:
- Primary: "Frontend Developer", "React Developer", "Vue Developer"
- Secondary: "TypeScript", "Responsive Design", "Web Performance"
- Long-tail: "Freelance React developer Mexico", "Frontend contractor remote"

### Ubicación estratégica:
- Title tag (primera keyword)
- H1 (variación de primary)
- Primer párrafo (LSI keywords)
- Alt text de imágenes
- Anchor text de links internos

## Microcopy

### Formulario de contacto:
```html
<label>Nombre</label>
<input placeholder="Tu nombre" />

<label>Email</label>
<input placeholder="tu@email.com" />

<label>Mensaje</label>
<textarea placeholder="Cuéntame sobre tu proyecto..."></textarea>

<button>Enviar mensaje →</button>
<p class="help-text">Respuesta en 24-48h · Sin spam</p>
```

### Error messages:
```
❌ "Campo requerido"
✅ "Por favor ingresa tu nombre"

❌ "Email inválido"
✅ "Ingresa un email válido (ej: ana@email.com)"
```

## Checklist de Contenido

- [ ] Hero headline claro en < 10 palabras
- [ ] Subheadline con valor único
- [ ] CTA con verbo de acción
- [ ] About con estructura PAS
- [ ] Proyectos con STAR o PAR
- [ ] Skills agrupadas por categoría
- [ ] Microcopy en formularios
- [ ] Keywords SEO en lugares clave
- [ ] Tone consistente en todo el sitio
- [ ] Sin jargon corporativo vacío

## Herramientas

- **Hemingway App**: Legibilidad
- **Grammarly**: Gramática y tono
- **AnswerThePublic**: Keywords LSI
- **CoSchedule Headline Analyzer**: Titulares
- **UX Copywriting Checklist**: patrones.co/copywriting

---

**Skill Version:** 1.0
**Última actualización:** 2026-03-23
