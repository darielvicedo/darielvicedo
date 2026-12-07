import "./scss/styles.scss";
import "bootstrap-icons/font/bootstrap-icons.css";
import "bootstrap";

import { initGtm } from "./gtag";

const gtmId = import.meta.env.VITE_GTM_ID as string | undefined;
if (gtmId) {
	initGtm(gtmId);
}
