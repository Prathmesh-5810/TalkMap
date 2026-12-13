export const EXAMPLE_VOICE_PROMPTS = [
  'Find the nearest petrol station.',
  'Find the fastest route to the airport.',
  'Avoid toll roads.',
  'How long will my journey take?',
]

export const MAP_LAYERS = [
  {
    id: 'standard',
    label: 'Dark Nav',
    description: 'High-contrast charcoal road network',
  },
  {
    id: 'terrain',
    label: 'Terrain',
    description: 'Topographic contours & elevation shading',
  },
  {
    id: 'traffic',
    label: 'Traffic Preview',
    description: 'Corridor flow overlay (preview only)',
  },
]

export const TRAVEL_MODES = [
  { id: 'drive', label: 'Drive' },
  { id: 'transit', label: 'Transit' },
  { id: 'walk', label: 'Walk' },
  { id: 'cycle', label: 'Cycle' },
]

export const ROUTE_ALTERNATIVES = [
  {
    id: 'fastest',
    name: 'Fastest Corridor',
    tag: 'Primary',
    summary: 'Awaiting live routing engine',
    tollSensitive: false,
    svgPath: 'M 230 390 C 275 360, 325 320, 385 290 S 490 245, 575 185',
  },
  {
    id: 'balanced',
    name: 'Balanced Arterial',
    tag: 'Alternative',
    summary: 'Awaiting live routing engine',
    tollSensitive: false,
    svgPath: 'M 230 390 C 245 310, 310 250, 395 235 S 515 215, 575 185',
  },
  {
    id: 'toll-free',
    name: 'Toll-Free Corridor',
    tag: 'No Tolls',
    summary: 'Awaiting live routing engine',
    tollSensitive: true,
    svgPath: 'M 230 390 C 295 405, 390 385, 455 330 S 545 250, 575 185',
  },
]

export const PREVIEW_POI_MARKERS = [
  {
    id: 'poi-fuel',
    category: 'fuel',
    label: 'Petrol Station (Preview)',
    x: 342,
    y: 312,
  },
  {
    id: 'poi-transit',
    category: 'transit',
    label: 'Transit Hub (Preview)',
    x: 448,
    y: 238,
  },
  {
    id: 'poi-airport',
    category: 'airport',
    label: 'Airport Terminal (Preview)',
    x: 575,
    y: 185,
  },
]

export const DEFAULT_ROUTE_PREFERENCES = {
  avoidTolls: false,
  avoidHighways: false,
  avoidFerries: false,
}
