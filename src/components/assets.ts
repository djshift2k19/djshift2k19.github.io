// Optional personal files, picked up at build time when they exist in src/assets/:
//   me.jpg (or .jpeg/.png/.webp)  portrait for the hero and About
//   cv.pdf                        one-page CV offered as a download
const first = (g: Record<string, string>) => Object.values(g)[0] as string | undefined;

export const photo = first(import.meta.glob<string>('../assets/me.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }));
export const cv = first(import.meta.glob<string>('../assets/cv.pdf', { eager: true, query: '?url', import: 'default' }));
/** A 480px-wide copy of the portrait for phones, if present (src/assets/me-480.jpg). */
export const photoSmall = first(import.meta.glob<string>('../assets/me-480.jpg', { eager: true, query: '?url', import: 'default' }));
/** Photo from the Cloud23 awards evening, shown with the awards (src/assets/award.jpg). */
export const awardPhoto = first(import.meta.glob<string>('../assets/award.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }));
/** Photo with the Top Performer trophy, cropped to Shepherd only (src/assets/trophy.jpg). */
export const trophyPhoto = first(import.meta.glob<string>('../assets/trophy.{jpg,jpeg,png,webp}', { eager: true, query: '?url', import: 'default' }));
