export type NavSection = "home" | "senderos" | "eventos" | "blog" | "acerca";

export interface NavbarOptions {
	/** Selector CSS del contenedor donde se renderizará el navbar (por defecto "#app-navbar") */
	targetSelector?: string;
	/** Sección activa para marcar .active y aria-current="page" */
	activeSection?: NavSection;
	/** Submenú o sección destacada/expandida por defecto */
	openMenu?: NavSection | null;
	/** Nombre o marca mostrada a la izquierda del navbar */
	brandLabel?: string;
	/** Enlace de la marca (por defecto "/") */
	brandHref?: string;
}

interface NavItem {
	id: NavSection;
	label: string;
	href: string;
	icon: string;
	children?: { label: string; href: string }[];
}

const NAV_ITEMS: NavItem[] = [
	{
		id: "home",
		label: "Inicio",
		href: "/",
		icon: "bi-house-fill",
	},
	{
		id: "senderos",
		label: "Senderos",
		href: "/senderos/",
		icon: "bi-compass-fill",
	},
	{
		id: "eventos",
		label: "Eventos",
		href: "/eventos/",
		icon: "bi-calendar-fill",
	},
	{
		id: "blog",
		label: "Blog",
		href: "/blog/",
		icon: "bi-file-text-fill",
	},
];

/**
 * Renderiza el navbar de Bootstrap dentro del contenedor indicado.
 */
export function renderNavbar(options: NavbarOptions = {}): void {
	const {
		targetSelector = "#app-navbar",
		activeSection,
		openMenu = null,
		brandLabel = "El Matancero Errante",
		brandHref = "/",
	} = options;

	const container = document.querySelector<HTMLElement>(targetSelector);
	if (!container) return;

	const currentPath = window.location.pathname;

	const linksHtml = NAV_ITEMS.map((item) => {
		const isActive = item.id === activeSection;
		const isExpanded = openMenu === item.id;

		// Si tiene submenú (dropdown de Bootstrap)
		if (item.children && item.children.length > 0) {
			const dropdownId = `navbar-dropdown-${item.id}`;
			const childrenHtml = item.children
				.map((child) => {
					const isChildCurrent = currentPath === child.href;
					return /*html*/ `
            <li>
              <a
                class="dropdown-item ${isChildCurrent ? "active" : ""}"
                href="${child.href}"
                ${isChildCurrent ? 'aria-current="page"' : ""}
              >
                ${child.label}
              </a>
            </li>
          `;
				})
				.join("");

			return /*html*/ `
        <li class="nav-item dropdown">
          <a
            class="nav-link dropdown-toggle ${isActive ? "active" : ""}"
            href="${item.href}"
            id="${dropdownId}"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="${isExpanded ? "true" : "false"}"
            ${isActive ? 'aria-current="page"' : ""}
          >
            <i class="bi ${item.icon} me-1" aria-hidden="true"></i>
            ${item.label}
          </a>
          <ul class="dropdown-menu ${isExpanded ? "show" : ""}" aria-labelledby="${dropdownId}">
            ${childrenHtml}
          </ul>
        </li>
      `;
		}

		// Enlace simple sin submenú
		return /*html*/ `
      <li class="nav-item">
        <a
          class="nav-link ${isActive ? "active" : "text-dark"} ${isExpanded ? "fw-semibold" : ""}"
          href="${item.href}"
          ${isActive ? 'aria-current="page"' : ""}
        >
          <i class="bi ${item.icon} me-1" aria-hidden="true"></i>
          ${item.label}
        </a>
      </li>
    `;
	}).join("");

	container.innerHTML = /*html*/ `
    <nav class="navbar navbar-expand-lg bg-primary">
      <div class="container-fluid">
        <a class="navbar-brand" href="${brandHref}">
            <img src="/favicon-32x32.png" alt="Logo" width="32" height=32" class="d-inline-block align-text-top rounded">
            ${brandLabel}
        </a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbarContent"
          aria-controls="mainNavbarContent"
          aria-expanded="false"
          aria-label="Alternar navegación"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="mainNavbarContent">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
            ${linksHtml}
          </ul>
        </div>
      </div>
    </nav>
  `;
}

/**
 * Inicializa el navbar leyendo atributos data-* desde el contenedor HTML.
 * Ejemplo en HTML: <div id="app-navbar" data-active="senderos"></div>
 */
export function initNavbarFromDataset(selector = "#app-navbar"): void {
	const container = document.querySelector<HTMLElement>(selector);
	if (!container) return;

	const activeSection = container.dataset.active as NavSection | undefined;
	const openMenu =
		(container.dataset.openMenu as NavSection | undefined) ?? null;
	const brandLabel = container.dataset.brand;
	const brandHref = container.dataset.brandHref;

	renderNavbar({
		targetSelector: selector,
		activeSection,
		openMenu,
		...(brandLabel ? { brandLabel } : {}),
		...(brandHref ? { brandHref } : {}),
	});
}
