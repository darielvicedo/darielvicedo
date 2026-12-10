export interface RouteOptions {
	targetSelector?: string;
	cols?: string;
}

interface RouteItem {
	href: string;
	img: string;
	title: string;
	subtitle: string;
	text: string;
	distance: string;
	difficult: string;
	time: string;
	isFree: boolean;
}

const ROUTE_ITEMS: RouteItem[] = [
	{
		href: "/senderos/corazon-del-valle.html",
		img: "https://1drv.ms/i/c/723dca80298e4061/IQSX2-CgAzdTRqITPe5EBnoFAX6mHMCCOmCjAV8P-59Ea6w",
		title: "Corazón del Valle",
		subtitle: "Sendero",
		text: "Un hermoso y tranquilo paseo por el corazón del Valle del Yumurí, ideal para hacer fotografías al amanecer y comenzar el día cargados de energía.",
		distance: "~12 km",
		difficult: "Fácil",
		time: "2'30\"",
		isFree: true,
	},
];

export function renderRoutes(options: RouteOptions = {}): void {
	const { targetSelector = "#app-routes", cols } = options;

	const container = document.querySelector<HTMLElement>(targetSelector);
	if (!container) return;

	const cards = ROUTE_ITEMS.map((item) => {
		return /*html*/ `
		<div class="col">
			<div class="card border-3 h-100 shadow-sm ${item.isFree ? "border-info" : "border-warning"}">
				<img
					src="${item.img}"
					class="card-img-top"
					alt="Sendero: Corazon del Valle"
				/>
				<div class="card-body bg-primary">
					<div class="d-flex justify-content-between align-items-center">
						<div>
							<h5 class="card-title text-dark">${item.title}</h5>
							<h6 class="card-subtitle mb-2 text-secondary">${item.subtitle}</h6>
						</div>
						<div>
							<span class="${item.isFree ? "badge text-bg-info" : ""}">
								${item.isFree ? "gratis" : ""}
							</span>
						</div>
					</div>
					<p class="card-text">
                        ${item.text}
					</p>
					<hr />
					<p class="card-text">
						<i class="bi bi-bezier2 text-secondary"></i>
						<span class="font-monospace text-dark">${item.distance}</span>

						&bull;

						<i class="bi bi-reception-4 text-secondary"></i>
						<span class="font-monospace text-dark">${item.difficult}</span>

						&bull;

						<i class="bi bi-clock-fill text-secondary"></i>
						<span class="font-monospace text-dark">${item.time}</span>
					</p>

					<a href="${item.href}" class="btn btn-secondary float-end">Detalles</a>
				</div>
			</div>
		</div>
        `;
	});

	container.innerHTML = /*html*/ `
	<div class="row row-cols-1 row-cols-md-${cols} g-3">
		${cards}
	</div>
	`;
}

export function initRoutesFromDataset(selector = "#app-routes"): void {
	const container = document.querySelector<HTMLElement>(selector);
	if (!container) return;

	const cols = container.dataset.cols;

	renderRoutes({
		targetSelector: selector,
		cols,
	});
}
