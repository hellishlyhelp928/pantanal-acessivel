import "./styles/reset.css";
import "./styles/tokens.css";
import "./styles/typography.css";
import "./styles/global.css";
import "./styles/accessibility.css";
import "./styles/animations.css";
import "./styles/components.css";

import { mountAudioControl } from "./components/common/audio-control.js";
import { mountDialog } from "./components/common/dialog.js";
import { Home } from "./pages/home/home.js";
import { audioService } from "./services/audio/audio-service.js";

const app = document.querySelector("#app");

app.innerHTML = Home();
mountAudioControl(app, audioService);
mountDialog(app, "sample-dialog");
