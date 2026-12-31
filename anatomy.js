// Mirror one side of each anatomical drawing about the spine. Coordinates are
// shared between the front and back to keep the landmarks aligned.
const skin = '#ebedef'
const muscle = '#d4d6da'
const outline = '#bfc3c9'

const arm = `M31 51 Q45 52 46 70 L46 75 Q52 84 51 93
  L53 103 Q57 109 58 118 L62 140 Q67 147 68 151 L71 157
  Q71 160 68 157 L65 153 L66 166 Q65 169 63 167 L62 157
  L62 170 Q60 173 59 169 L58 158 L58 168 Q56 170 55.5 167
  L55 157 L54 164 Q52 166 52 162 L52 151 L53 141
  C49 131 42 121 41 109 L39 101 Q34 92 33 83 L29 75Z`

const torso = `M10 30 L11 41 Q14 44 29 49 Q42 52 41 61
  L33 82 Q31 91 27 98 Q24 108 24 117 L26 124 Q31 137 27 149
  L8 157 L-8 157 L-27 149 Q-31 137 -26 124 L-24 117 Q-24 108 -27 98
  Q-31 91 -33 82 L-41 61 Q-42 52 -29 49 Q-14 44 -11 41 L-10 30Z`

const leg = `M27 128 C32 142 32 160 30 176 Q29 188 26 201
  Q26 207 24 217 L26 229 Q29 242 24 261 L21 277 L22 285
  Q28 293 28 299 Q28 303 17 302 Q10 303 10 299 L9 286
  Q11 276 8 260 Q3 241 6 227 L7 217 Q4 210 6 201
  C4 185 1 182 1 160 L0 153 L0 139Z`

const head = `M0 3 C11 3 15 10 14 21 Q17 19 15 26 Q14 30 12 29
  L11 33 L5 39 Q0 42 -5 39 L-11 33 L-12 29 Q-14 30 -15 26
  Q-17 19 -14 21 C-15 10 -11 3 0 3Z`

// Smaller facets indicate fibre direction and distinguish neighbouring regions.
const front = {
  skuldre: [
    'M17 53 C29 47 40 51 44 62 L45 73 Q41 70 35 70 Q29 59 17 53Z',
    'M21 56 Q33 67 34 74 L31 79 Q28 66 21 56Z',
  ],
  bryst: [
    'M1 59 Q7 54 17 55 Q27 63 31 79 C25 84 17 85 8 85 Q1 85 1 78Z',
  ],
  biceps: [
    'M35 71 Q44 71 46 82 C48 90 44 99 42 102 C35 95 32 83 35 71Z',
    'M45 75 Q52 84 49 95 L46 101 Q49 87 45 75Z',
  ],
  triceps: ['M34 73 L32 84 Q34 93 38 97 Q33 86 34 73Z'],
  underarmer: [
    'M50 94 C58 108 57 123 61 141 L58 142 Q53 119 44 108Z',
    'M41 103 Q51 121 55 142 C51 133 41 119 41 103Z',
  ],
  mage: [
    'M1 88 Q6 85 13 87 L13 96 Q8 94 1 97Z',
    'M1 99 Q8 96 13 98 L12 107 Q7 105 1 108Z',
    'M1 110 Q7 107 12 109 L11 118 Q7 117 1 119Z',
    'M1 121 Q6 119 11 120 C11 130 7 137 1 145Z',
    'M15 88 L29 82 L27 89 L16 95Z',
    'M16 97 L27 91 L25 99 L15 105Z',
    'M15 107 L24 101 L23 112 L14 120Z',
    'M13 123 L23 114 L25 124 L8 138Z',
  ],
  forside: [
    'M26 129 Q16 139 12 159 C8 174 9 186 15 198 Q16 172 26 129Z',
    'M28 136 Q33 165 25 190 L19 201 Q22 186 19 174Z',
    'M9 179 Q10 193 14 198 L11 204 Q4 206 6 194Z',
    'M2 153 L17 139 Q6 159 6 184 Q1 173 2 153Z',
    'M18 177 Q21 190 17 201 L15 202Z',
  ],
  legger: [
    'M24 216 Q29 241 21 264 L19 279 Q17 237 24 216Z',
    'M20 218 Q16 246 16 272 Q9 238 13 219Z',
    'M9 214 Q4 235 10 253 Q9 230 12 219Z',
  ],
}

const back = {
  rygg: [
    'M1 38 L9 35 Q8 46 26 51 C16 54 10 67 6 80 L1 90Z',
    'M22 55 Q14 59 10 71 L26 64Z',
    'M10 73 L27 66 L33 78 Q23 80 10 73Z',
    'M9 75 Q18 81 32 80 Q28 94 23 102 L13 111 L4 92Z',
    'M4 94 L14 112 L9 118Z',
  ],
  skuldre: [
    'M23 53 Q37 47 43 61 L45 75 Q31 70 23 53Z',
    'M31 69 Q35 72 40 74 L34 74Z',
  ],
  triceps: [
    'M35 73 Q44 76 45 83 L42 96 Q38 91 37 87Z',
    'M45 77 Q51 84 50 97 L46 99 L45 93Z',
    'M35 82 L43 99 L41 103 Q35 93 35 82Z',
  ],
  underarmer: [
    'M51 99 Q58 116 61 141 L57 142 L48 113Z',
    'M42 105 Q41 119 54 141 L47 110Z',
    'M47 103 Q51 115 54 134 Q47 117 44 110Z',
  ],
  mage: [
    'M23 103 L23 117 L25 124 L12 120 L15 111Z',
  ],
  korsrygg: [
    'M1 92 Q5 106 8 116 L2 135Z',
    'M2 137 L10 118 L23 125 Q13 126 2 137Z',
  ],
  sete: [
    'M2 139 C8 131 15 126 25 126 Q32 140 28 155 C18 159 11 160 2 154Z',
  ],
  bakside: [
    'M29 155 Q31 178 24 203 L22 207 Q23 184 18 159Z',
    'M17 159 Q23 183 20 204 Q14 191 11 159Z',
    'M3 157 L9 160 L12 181 L9 202 Q4 183 3 157Z',
    'M13 185 L18 204 L10 211Z',
  ],
  legger: [
    'M22 208 Q29 231 24 246 Q16 248 16 228Z',
    'M10 211 Q16 220 14 244 C13 253 6 251 6 240 Q6 223 10 211Z',
    'M8 249 Q15 255 16 244 Q18 250 25 247 L19 270 L18 283 L15 283 L14 270Z',
  ],
}

const mirror = (paths) => paths + `<g transform="scale(-1 1)">${paths}</g>`
const path = (d) => `<path d="${d}"/>`

function figure(regions, colors, x) {
  const body = mirror(path(arm) + path(leg)) + path(torso)
  const layers = Object.entries(regions).map(([key, facets]) => {
    const color = /^#([a-f\d]{3}|[a-f\d]{6})$/i.test(colors[key]) ? colors[key] : muscle
    return `<g fill="${color}">${facets.map(d => `<path data-muscle="${key}" d="${d}"/>`).join('')}</g>`
  }).join('')
  const detail = regions === front
    ? 'M3 56 L11 44 L8 35 L6 45Z M9 207 Q16 202 22 206 L19 215 Q11 219 9 207Z M12 283 L19 282 L25 296 L14 294Z'
    : 'M10 282 Q16 287 21 282 L23 294 L12 295Z'
  return `<g transform="translate(${x} 0)" stroke-linejoin="round">
    <g fill="${skin}" stroke="${outline}" stroke-width="1">${body}</g>
    <g fill="${skin}">${body}</g>
    <g stroke="#fff" stroke-width=".95" fill="${muscle}">${mirror(path(detail) + layers)}</g>
    <path fill="${skin}" stroke="${outline}" stroke-width=".7" d="${head}"/>
  </g>`
}

export function anatomy(colors = {}) {
  return `<svg class="anatomy" viewBox="0 0 328 306" width="100%" role="img" aria-label="Muskelkart forfra og bakfra" xmlns="http://www.w3.org/2000/svg">
    ${figure(front, colors, 82)}${figure(back, colors, 246)}
  </svg>`
}

// Original sketches of the starting positions. Draw the far limbs first and
// highlight the intended stretch, without implying an exact range of motion.
const ink = '#272e38'
const far = '#787f89'
const hot = '#fa5725'
const edge = '#fff'
const ground = '#d8dbe0'

const shape = (d, color = ink) => `<path d="${d}" fill="${color}"/>`
const line = (d, w = 6, color = ink) => `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none"/>`
const armLine = (d, width = 6) => line(d, width + 2.2, edge) + line(d, width)
const face = (x, y, tilt = 0) => `<g transform="translate(${x} ${y}) rotate(${tilt})">
  <ellipse fill="${ink}" stroke="${edge}" stroke-width="1.3" rx="7.6" ry="9.1"/>
  ${tilt ? shape('M5 -4L10 2L5 3Z') : ''}
</g>`
const floor = line('M15 111H129', 2, ground)
const wall = line('M113 12V111', 3, ground)
const frontStand =
  line('M65 64L61 87L59 107H52 M76 64L80 87L82 107H89', 8) +
  line('M65 64L61 84 M76 64L80 84', 10) +
  shape('M71 29Q48 29 56 43L60 57L59 67L70 70L82 67L81 57L86 40Q91 29 71 29') +
  face(71, 19)
const sideStand =
  line('M67 63L72 85L70 107H78', 8, far) +
  line('M64 63L62 86L57 107H64', 8) +
  line('M64 63L62 83', 11) +
  shape('M59 67Q50 65 56 54L56 39Q56 29 67 29Q80 29 76 42L72 56L72 68Z') +
  face(67, 19, 9)
const child =
  line('M29 83L60 103L21 107L13 103', 9, far) +
  line('M68 88L94 102L125 107', 6, far) +
  shape('M25 90C13 67 49 59 72 83Q80 98 65 102Q42 86 25 90') +
  line('M31 83Q44 87 60 99', 13) +
  armLine('M60 101L28 104L16 99', 8) +
  face(84, 99, 69) +
  armLine('M68 91L91 107L130 107') +
  line('M32 74Q46 66 68 84', 5, hot)

const sketches = {
  bryst: wall +
    line('M61 37L51 55L54 72', 6, far) +
    sideStand +
    line('M72 35L109 35L109 15') +
    line('M70 41L81 36', 7, hot),
  skuldre:
    frontStand +
    armLine('M58 35L84 37L103 39') +
    line('M57 36Q58 30 63 33', 7, hot) +
    armLine('M85 40L89 56L78 36L77 31'),
  biceps:
    line('M70 37L49 50L27 55', 6, far) +
    sideStand +
    armLine('M61 35L44 46L27 55') +
    line('M58 37L49 43', 6, hot),
  triceps:
    line('M84 35L93 11L59 7', 6, far) +
    line('M56 34L53 8L63 35', 6, far) +
    frontStand +
    armLine('M56 35L53 8') +
    line('M55 27L54 15', 7, hot) +
    armLine('M61 7L53 7', 5),
  underarmer:
    sideStand +
    line('M71 35L87 50L108 47', 6, far) +
    armLine('M62 35L85 35L106 35L107 49') +
    line('M86 35L100 35', 6, hot) +
    line('M103 48L110 46', 4, far),
  mage:
    line('M103 79L109 97L134 103', 6, far) +
    line('M66 102L41 101L18 106L10 102', 8) +
    line('M63 102L41 101', 11) +
    shape('M51 106Q60 93 77 91Q90 88 95 74Q102 66 109 76Q113 85 99 96Q84 109 66 108Z') +
    line('M75 104Q87 102 94 96', 6, hot) +
    face(112, 65, 16) +
    armLine('M100 80L103 107L132 107'),
  rygg: child,
  korsrygg: child,
  sete:
    line('M67 95L88 65L119 77L124 70', 8, far) +
    line('M35 94L61 78L84 70', 6, far) +
    shape('M29 108Q20 93 35 89Q48 89 69 91Q81 101 69 108Z') +
    face(16, 98, -77) +
    line('M67 99L96 81L86 65', 10) +
    armLine('M97 81L80 52L71 54', 7) +
    line('M67 100Q73 101 76 96', 9, hot) +
    armLine('M36 99L68 87L86 70'),
  forside: wall +
    line('M69 35L91 38L108 35L108 30', 6, far) +
    line('M69 64L75 84L74 107H81', 8, far) +
    shape('M59 67Q50 65 56 54L56 39Q56 29 67 29Q80 29 76 42L72 56L72 68Z') +
    face(67, 19, 9) +
    line('M63 62L58 86L40 65L34 71', 8) +
    line('M63 62L58 86', 11) +
    line('M64 65L60 82', 7, hot) +
    armLine('M61 35L44 49L40 64'),
  bakside:
    line('M54 64L62 85L49 107L56 107', 8, far) +
    line('M78 43L86 65L85 83', 6, far) +
    line('M53 64L79 84L107 107L115 98', 8) +
    line('M53 64L79 84', 11) +
    shape('M42 62L61 43Q78 26 87 40Q93 50 76 56L56 72Q42 75 42 62Z') +
    face(94, 36, 48) +
    line('M55 68L74 83', 7, hot) +
    armLine('M74 45L66 64L77 79'),
  legger: wall +
    line('M82 36L108 33L108 28', 6, far) +
    line('M62 66L91 81L88 107L96 107', 8, far) +
    line('M62 66L91 81', 10, far) +
    line('M62 66L37 87L16 107H25', 8) +
    line('M62 66L39 86', 11) +
    shape('M54 60L73 31Q84 24 89 35Q94 43 80 54L65 72Q52 73 54 60Z') +
    face(90, 21, 25) +
    armLine('M78 39L95 44L108 43L108 38') +
    line('M34 90L23 100', 7, hot),
}

export function stretchArt(id) {
  if (!Object.hasOwn(sketches, id)) return ''
  return `<svg class="stretch-art" viewBox="0 0 144 120" width="100%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">
    ${floor}${sketches[id]}
  </svg>`
}
