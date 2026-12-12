// One hue per research theme. Paper illustrations in public/teasers use the same colours.
export const topics = {
  geometry: { label: 'Geometry & planning', color: '#3b4cca', tint: '#eceefd' },
  contact: { label: 'Contact & simulation', color: '#e0532b', tint: '#fdeee8' },
  motion: { label: 'Motion & control', color: '#d07a12', tint: '#fdf2e3' },
  learning: { label: 'Learning & vision', color: '#138a7e', tint: '#e3f4f1' },
} as const;
export type Topic = keyof typeof topics;
