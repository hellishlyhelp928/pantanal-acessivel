import "@fontsource-variable/fraunces";
import "@fontsource-variable/work-sans";
import "./expedition/expedition.css";
import "./services/accessibility/accessibility-preferences.js";
import { mountRouter } from "./router.js";

const app = document.querySelector("#app");
if (app) mountRouter(app);
