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

import { mountRouter } from "./router.js";

const app = document.querySelector("#app");

if (app) mountRouter(app);
