// Background themes for DomeZapp. (Called "moods" in the code and in team.current_mood
// for historical reasons.) Anyone whose saved mood no longer exists gets DEFAULT_MOOD.
export type MoodKey = 'mountains' | 'dome' | 'golden' | 'sage' | 'evergreen' | 'night'

export interface Mood {
  key: MoodKey
  label: string
  bg: string
  /** CSS background-image layered over bg */
  image: string
  imageSize: string
  imagePosition: string
  imageRepeat: string
  textColor: string
  mutedColor: string
  accent: string
}

/**
 * The triangle lattice from the Domes logo as a repeating tile.
 * `accents` colors a few individual triangles, as [row, column, color].
 */
function domePattern(fill: string, accents: [number, number, string][] = []): string {
  const side = 64
  const height = 56
  const cols = 6
  const rows = 6
  const accentAt = new Map(accents.map(([r, c, color]) => [`${r},${c}`, color]))
  let shapes = ''
  for (let r = 0; r < rows; r++) {
    const offset = r % 2 ? side / 2 : 0
    // The extra column on odd rows wraps the triangle that crosses the tile edge
    for (let c = r % 2 ? -1 : 0; c < cols; c++) {
      const color = accentAt.get(`${r},${(c + cols) % cols}`) || fill
      const x = c * side + offset
      const y = r * height
      shapes += `<path d="M${x + side / 2} ${y + 1.5}L${x + side - 1.5} ${y + height - 1}H${x + 1.5}Z" fill="${color}"/>`
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cols * side}" height="${rows * height}">${shapes}</svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
}

const TILE = { imageSize: 'auto', imagePosition: '50% 0', imageRepeat: 'repeat' }
const LIGHT = { textColor: '#543c2d', mutedColor: '#7a6552' }
const DARK = { textColor: '#ffffff', mutedColor: 'rgba(255,255,255,0.75)' }

export const MOODS: Record<MoodKey, Mood> = {
  mountains: {
    key: 'mountains', label: 'The Mountains', bg: '#fceccb', accent: '#f37029',
    image: 'url(/images/DomesMountainsDarkYellow.png)',
    imageSize: 'max(100%, 900px) auto', imagePosition: '38% 100%', imageRepeat: 'no-repeat',
    ...LIGHT,
  },
  dome: {
    key: 'dome', label: 'The Dome', bg: '#fdf3df', accent: '#3a7b3c',
    image: domePattern('#e7ebd0'), ...TILE, ...LIGHT,
  },
  golden: {
    key: 'golden', label: 'Golden Hour', bg: '#fbe7ae', accent: '#c98a00',
    image: domePattern('#f8dc8c'), ...TILE, ...LIGHT,
  },
  sage: {
    key: 'sage', label: 'Sage', bg: '#d3e6dd', accent: '#3f8372',
    image: domePattern('#c3dcd1'), ...TILE, ...LIGHT,
  },
  evergreen: {
    key: 'evergreen', label: 'Evergreen', bg: '#24502c', accent: '#ffcb1f',
    image: domePattern('#2b5b33', [[1, 1, '#3a7b3c'], [3, 4, '#3a7b3c'], [5, 2, '#3a7b3c']]),
    ...TILE, ...DARK,
  },
  night: {
    key: 'night', label: 'Night Sky', bg: '#14283d', accent: '#ffcb1f',
    image: domePattern('#193149', [[0, 4, '#24496b'], [2, 1, '#24496b'], [4, 3, '#24496b']]),
    ...TILE, ...DARK,
  },
}

export const MOOD_KEYS = Object.keys(MOODS) as MoodKey[]
export const DEFAULT_MOOD: MoodKey = 'mountains'

/** Background styles for a theme; used for the page itself and the picker previews. */
export function moodBackground(mood: Mood) {
  return {
    backgroundColor: mood.bg,
    backgroundImage: mood.image,
    backgroundSize: mood.imageSize,
    backgroundPosition: mood.imagePosition,
    backgroundRepeat: mood.imageRepeat,
  }
}
