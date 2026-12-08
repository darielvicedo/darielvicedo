import "./scss/styles.scss";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap";

import { initGtm } from "./gtag";
import { initNavbarFromDataset } from "./navbar";
import { initRoutesFromDataset } from "./routes";
import { renderCalendar } from "./calendar";

const gtmId = import.meta.env.VITE_GTM_ID as string | undefined;
if (gtmId) {
	initGtm(gtmId);
}

initNavbarFromDataset();
initRoutesFromDataset();
renderCalendar({
	year: 2027,
	month: 1,
	targetSelector: "#calendar",
	selectedDay: 2,
});
