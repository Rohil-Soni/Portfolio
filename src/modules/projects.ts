import { projects, type Project } from '../data/projects';

const STATUS_LABEL: Record<Project['status'], string> = {
  shipped: 'Shipped',
  live: 'Live',
  prototype: 'Prototype',
  research: 'Research',
};

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildList(items: string[], className: string): HTMLUListElement {
  const ul = el('ul', className);
  for (const item of items) {
    ul.appendChild(el('li', `${className}-item`, item));
  }
  return ul;
}

function buildLink(label: string, href: string): HTMLAnchorElement {
  const a = el('a', 'project__link', label);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function buildSection(project: Project): HTMLElement {
  const section = el('section', 'project');
  section.id = project.slug;
  section.setAttribute('aria-labelledby', `${project.slug}-title`);

  const header = el('header', 'project__header');
  const title = el('h2', 'project__title', project.name);
  title.id = `${project.slug}-title`;
  header.appendChild(title);
  header.appendChild(el('span', 'project__status', STATUS_LABEL[project.status]));
  if (project.tagline) header.appendChild(el('p', 'project__tagline', project.tagline));
  section.appendChild(header);

  for (const paragraph of project.overview) {
    section.appendChild(el('p', 'project__overview', paragraph));
  }
  if (project.role) section.appendChild(el('p', 'project__role', `Role: ${project.role}`));
  if (project.stack.length) section.appendChild(buildList(project.stack, 'project__stack'));
  if (project.highlights.length) {
    section.appendChild(buildList(project.highlights, 'project__highlights'));
  }
  if (project.tags.length) section.appendChild(buildList(project.tags, 'project__tags'));

  const links = el('p', 'project__links');
  links.appendChild(buildLink('Repository', project.links.repo));
  if (project.links.live) links.appendChild(buildLink('Live site', project.links.live));
  if (project.links.demo) links.appendChild(buildLink('Demo', project.links.demo));
  section.appendChild(links);

  return section;
}

function buildIndex(published: Project[]): HTMLElement {
  const nav = el('nav', 'project-index');
  nav.setAttribute('aria-label', 'Projects');
  nav.appendChild(el('h2', 'project-index__title', 'Projects'));
  const ul = el('ul', 'project-index__list');
  for (const project of published) {
    const li = el('li', 'project-index__item');
    const a = el('a', 'project-index__link', project.name);
    a.href = `#${project.slug}`;
    li.appendChild(a);
    ul.appendChild(li);
  }
  nav.appendChild(ul);
  return nav;
}

export function initProjects(): void {
  const mount = document.getElementById('projects');
  if (!mount) return;

  const published = projects.filter((project) => !project.draft);
  if (published.length === 0) return;

  mount.appendChild(buildIndex(published));
  for (const project of published) {
    mount.appendChild(buildSection(project));
  }
}