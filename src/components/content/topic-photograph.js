import { photographs } from "../../data/photographs.js";

// Callers supply only internal topic IDs. Labels and accessible names remain on controls.
export function TopicPhotograph(id) {
  const topicPhoto = { plants: "vegetation", animals: "fauna" }[id] ?? id;
  const photo =
    photographs[topicPhoto === "preservation" ? "landscape" : topicPhoto];
  if (!photo) throw new RangeError(`Unknown photograph topic: ${id}`);
  const width = 480;
  const aspectRatio = photo.width / photo.height || 1.5;
  const height = Math.round(width / aspectRatio);
  return `<img class="topic-photograph" src="${photo.src}" alt="" loading="lazy" width="${width}" height="${height}" />`;
}
