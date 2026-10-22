export function WetlandIllustration() {
  return `<svg class="wetland-art" viewBox="0 0 620 470" role="img" aria-labelledby="wetland-title wetland-description">
    <title id="wetland-title">Paisagem ilustrada do Pantanal</title>
    <desc id="wetland-description">Sol sobre morros verdes, água em curvas e plantas nas margens. A ilustração não representa um animal mascote.</desc>
    <defs>
      <clipPath id="wetland-window"><path d="M53 63c70-49 176-46 244-27 113-40 236 20 267 119 46 146-45 265-173 286-139 24-310-13-348-131C11 204 1 103 53 63Z"/></clipPath>
    </defs>
    <g clip-path="url(#wetland-window)">
      <path class="wetland-art__sky" d="M0 0h620v470H0z"/>
      <circle class="wetland-art__sun" cx="435" cy="112" r="51"/>
      <path class="wetland-art__ridge-back" d="M0 216c62-60 101-44 156-79 57-36 91 7 134 21 44 14 79-11 126-30 63-26 133 19 204 13v329H0Z"/>
      <path class="wetland-art__ridge-front" d="M0 265c57-46 111-25 160-50 57-30 79 19 135 27 59 8 94-33 151-21 67 14 94 42 174 7v242H0Z"/>
      <path class="wetland-art__water" d="M0 313c95-18 151 5 236-4 81-9 117-42 199-29 61 10 112 35 185 15v175H0Z"/>
      <path class="wetland-art__water-line" d="M86 365c52-10 93 4 139 0m79-17c48-11 88-5 128 5m-275 49c38-7 71 0 104 2m140-20c40-10 79-5 118 2"/>
      <path class="wetland-art__plant" d="M78 340c-7-41-4-76 10-112m-9 46-23-19m25 7 19-27m391 99c-1-39 7-70 27-100m-25 49-19-21m23 7 22-27"/>
      <path class="wetland-art__plant-detail" d="M70 274c-15-19-21-35-20-51 16 9 24 25 20 51Zm26-21c4-24 13-39 30-51 2 20-8 37-30 51Zm370 26c-13-19-17-36-13-51 15 11 20 28 13 51Zm31-23c6-22 17-37 34-47 0 19-11 35-34 47Z"/>
    </g>
    <path class="wetland-art__outline" d="M53 63c70-49 176-46 244-27 113-40 236 20 267 119 46 146-45 265-173 286-139 24-310-13-348-131C11 204 1 103 53 63Z"/>
  </svg>`;
}
