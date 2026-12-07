type GtmEventPayload = Record<string, unknown>;

declare global {
	interface Window {
		dataLayer?: GtmEventPayload[];
	}
}

let isGtmInitialized = false;

export function initGtm(containerId: string): void {
	if (!containerId || isGtmInitialized || typeof window === "undefined") {
		return;
	}

	isGtmInitialized = true;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({
		"gtm.start": new Date().getTime(),
		event: "gtm.js",
	});

	// Inyecta el <script> dentro de <head> (nunca un <div> ahí)
	const script = document.createElement("script");
	script.async = true;
	script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(containerId)}`;

	const firstScript = document.head.getElementsByTagName("script")[0];
	if (firstScript && firstScript.parentNode) {
		firstScript.parentNode.insertBefore(script, firstScript);
	} else {
		document.head.appendChild(script);
	}
}

export function pushGtmEvent(
	eventName: string,
	params: GtmEventPayload = {},
): void {
	if (typeof window === "undefined") return;
	window.dataLayer = window.dataLayer || [];
	window.dataLayer.push({
		event: eventName,
		...params,
	});
}
