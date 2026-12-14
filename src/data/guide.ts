/** Size of each picture in public/guide, and where the head sits across its width. Same scale for all. */
export const poses = {
  welcome: { w: 1217, h: 600, head: 0.466 },
  left: { w: 652, h: 594, head: 0.632 },
  right: { w: 673, h: 594, head: 0.351 },
  explain: { w: 615, h: 600, head: 0.379 },
  think: { w: 524, h: 600, head: 0.319 },
  vision: { w: 630, h: 600, head: 0.354 },
}
export type Pose = keyof typeof poses
/** Arabic mirrors the page, so he points the other way. */
export const mirrored: Partial<Record<Pose, Pose>> = { left: 'right', right: 'left' }
export const src = (p: Pose) => `./guide/${p}.webp`
