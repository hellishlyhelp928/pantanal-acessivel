import panorama from "../assets/photography/panorama.webp";
import river from "../assets/photography/rio.webp";
import vegetation from "../assets/photography/vegetacao.webp";
import caiman from "../assets/photography/jacare.webp";

import capybara from "../assets/photography/capivara.webp";
import jaguar from "../assets/photography/onca-pantanal.webp";
import blueMacaws from "../assets/photography/araras-azuis.webp";

export const photographs = {
  capybara: {
    src: capybara,
    alt: "Capivara na água junto à margem com vegetação no Pantanal.",
    author: "Jan Fleischmann / Wolves201",
    source: "https://commons.wikimedia.org/wiki/File:Pantanal_capybara_JF5.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  onca: {
    src: jaguar,
    width: 1440,
    height: 960,
    alt: "Onça-pintada deitada entre arbustos no Pantanal.",
    author: "Leonardo Ramos",
    source: "https://commons.wikimedia.org/wiki/File:On%C3%A7a_do_Pantanal.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  araras: {
    src: blueMacaws,
    width: 1440,
    height: 1080,
    alt: "Araras-azuis pousadas em galhos entre folhagens no Pantanal.",
    author: "Ebertfloresta",
    source:
      "https://commons.wikimedia.org/wiki/File:Araras_Azuis_no_Colorido_da_Flora_do_Pantanal.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  landscape: {
    src: panorama,
    alt: "Vista aérea de áreas alagadas e vegetação no Pantanal, Mato Grosso.",
    author: "Filipefrazao",
    source:
      "https://commons.wikimedia.org/wiki/File:Pantanal,_Mato_Grosso,_Brasil.jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  water: {
    src: river,
    alt: "Rio Pixaim com reflexos do céu e vegetação nas margens, no Pantanal.",
    author: "MarinelsonAlmeidaSilva",
    source:
      "https://commons.wikimedia.org/wiki/File:Rio_Pixaim_Pantanal_Matogrossense.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  vegetation: {
    src: vegetation,
    alt: "Vegetação com flores no Pantanal brasileiro.",
    author: "Geoff Gallice",
    source:
      "https://commons.wikimedia.org/wiki/File:Flickr_-_ggallice_-_Pantanal_vegetation.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  fauna: {
    src: caiman,
    alt: "Jacaré fotografado no Pantanal; foto de referência, não identificação do animal do relatório.",
    author: "Leyo",
    source:
      "https://commons.wikimedia.org/wiki/File:Caiman_yacare_Pantanal.jpg",
    license: "CC BY-SA 3.0 CH",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/ch/",
  },
};
