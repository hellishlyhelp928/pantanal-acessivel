import "@fontsource-variable/fraunces";
import "@fontsource-variable/work-sans";
import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/typography.css";
import "./styles/global.css";
import "./styles/accessibility.css";
import "./styles/animations.css";
import "./styles/components.css";
import "./styles/home.css";
import "./styles/infantil-two.css";
import "./styles/content.css";
import "./styles/games.css";
import "./styles/progress.css";
import "./styles/information-pages.css";
import "./styles/accessibility-page.css";
import "./styles/editorial.css";
import "./styles/domain-refinement.css";
import "./styles/auth.css";
import "./styles/front-end-overhaul.css";

import "./services/accessibility/accessibility-preferences.js";
import { mountRouter } from "./router.js";

const app = document.querySelector("#app");

if (app) mountRouter(app);
