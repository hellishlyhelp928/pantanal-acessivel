import { photographs } from "../../data/photographs.js";

// Callers supply only internal topic IDs. Labels and accessible names remain on controls.
export function TopicPhotograph(id) {
  const photo =
    photographs[
      { plants: "vegetation", animals: "fauna", preservation: "landscape" }[
        id
      ] ?? id
    ];
  if (!photo) throw new RangeError(`Unknown photograph topic: ${id}`);
  return `<img class="topic-photograph" src="${photo.src}" alt="" loading="lazy" width="480" height="320" />`;
}
