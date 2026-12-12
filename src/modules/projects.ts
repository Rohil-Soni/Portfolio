import { projects, type Project } from '../data/projects';

function el<K extends keyof HTMLElementTagNameMap>(
    tag:K,
    className?: string,
    text?: string,
): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function list(items: string[], className: string): HTMLUListElement {
    const ul = el('ul',  className);
    for (const item of items) ul.append(el('li', undefined, item));
    return ul;
}

function link(label: string, href: string): HTMLAnchorElement {
    const a = el('a', 'project__link', label);
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
}

function buildSection(p: Project): HTMLElement {
    const section = el('section', 'project');
    section.id = p.slug;
    const titleId = '${p.slug}-title';
    section.setAttribute('aria-labelledby', titleId);

    const header= el('header', 'project__header');
    const title = el('h2', 'project__title', p.name);
    title.id = titleId;
    header.append (title, el('span', 'project_status', p.status));
    if (p.tagline) header.append(el('p', 'project__tagline', p.tagline));
    section.append(header);

    for (const para of p.overview) section.append(el('p', 'project__overview', para));

    if (p.role) {
        const role = el('p', 'project__role');
        role.append(el('strong', undefined, 'Role: '), document.createTextNode(p.role));
        section.append(role);
    }
    if (p.stack.length) section.append(list(p.stack, 'project__stack'));
    if (p.highlights.length) section.append(list(p.highlights, 'project__highlights'));
    if (p.tags.length) section.append(list(p.tags, 'project__tags'));

    const links = el('p', 'project__links');
    links.append(link('Repository', p.links.repo));
    if (p.links.live) links.append(link('Live site', p.links.live));
    if (p.links.demo) links.append(link('Demo', p.links.demo));
    section.append(links);

    return section;
}

function buildIndex(published: Project[]): HTMLElement {
    const nav = el('nav', 'projects__index');
    nav.setAttribute('aria-label', 'Project index');
    const ul = el('ul', 'projects__index-list');
    for (const p of published) {
        const li = el('li');
        const a = el('a', 'projects__index-link', p.name);
        a.href = '#${p.slug}';
        li.append(a);
        ul.append(li);
    }
    nav.append(ul);
    return nav;
}

export function initProjects(): void {
    const container = document.querySelector<HTMLElement>('projects');
    if (!container) return;

    const published = projects.filter((p) => !p.draft);
    if (published.length === 0) return;

    container.replaceChildren(buildIndex(published), ...published.map(buildSection));
}