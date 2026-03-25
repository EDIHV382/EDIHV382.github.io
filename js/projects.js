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
            <div class="project-header-right">
              ${isComingSoon ? '<span class="badge-soon">Próximamente</span>' : ''}
              ${!isComingSoon && (project.github || project.demo) ? `
                <div class="project-links">
                  ${project.github ? `
                    <a href="${project.github}" target="_blank" rel="noopener"
                       class="project-link" aria-label="Ver código en GitHub" title="GitHub">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    </a>
                  ` : ''}
                  ${project.demo ? `
                    <a href="${project.demo}" target="_blank" rel="noopener"
                       class="project-link project-link-demo" aria-label="Ver demo en vivo" title="Demo">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                  ` : ''}
                </div>
              ` : ''}
            </div>
          </div>
          <div class="project-name">${project.nombre}</div>
          <p class="project-desc">${project.descripcion}</p>
          <div class="project-stack">
            ${project.tecnologias.map(tech =>
              `<span class="project-tech">${tech}</span>`
            ).join('')}
          </div>
          ${!isComingSoon && project.demo ? `
            <a href="${project.demo}" target="_blank" rel="noopener" class="project-demo-btn">
              Ver demo en vivo ↗
            </a>
          ` : ''}
        </div>
      `;
    }).join('');

    // Mousemove shine effect
    this.container.querySelectorAll('.project-card:not(.coming-soon)').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });
    });
  }
}

const projectsManager = new ProjectsManager();
projectsManager.load();
