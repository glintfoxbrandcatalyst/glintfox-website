// Procedural 3D particle geometry generators for GLINTFOX (Creative, CGI & Growth Agency).
// All 7 shapes represent agency disciplines in the GLINTFOX logo palette:
// Tangerine Gold (#FFA41B), Fox Orange (#FF6B1A), Berry Magenta (#D9267A),
// Electric Cyan (#00B4FF), and Royal Cobalt (#1D63ED).

type ColorRGB = [number, number, number]
type Vec3 = [number, number, number]

export interface ParticleStage {
  pos: Float32Array
  col: Float32Array
}

const GOLD: ColorRGB = [1.0, 0.643, 0.106]
const ORANGE: ColorRGB = [1.0, 0.42, 0.102]
const MAGENTA: ColorRGB = [0.851, 0.149, 0.478]
const CYAN: ColorRGB = [0.0, 0.706, 1.0]
const COBALT: ColorRGB = [0.114, 0.388, 0.929]
const WHITE_HOT: ColorRGB = [1.0, 0.92, 0.78]

function createRng(seed = 4219): () => number {
  let s = seed >>> 0
  return () => {
    s += 0x6d2b79f5
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function mixColor(c1: ColorRGB, c2: ColorRGB, t: number): ColorRGB {
  const k = Math.max(0, Math.min(1, t))
  return [
    c1[0] + (c2[0] - c1[0]) * k,
    c1[1] + (c2[1] - c1[1]) * k,
    c1[2] + (c2[2] - c1[2]) * k,
  ]
}

function rotatePoint(x: number, y: number, z: number, rx: number, ry: number, rz: number): Vec3 {
  const cy = Math.cos(rx)
  const sy = Math.sin(rx)
  const y1 = y * cy - z * sy
  const z1 = y * sy + z * cy

  const cx = Math.cos(ry)
  const sx = Math.sin(ry)
  const x2 = x * cx + z1 * sx
  const z2 = -x * sx + z1 * cx

  const cz = Math.cos(rz)
  const sz = Math.sin(rz)
  const x3 = x2 * cz - y1 * sz
  const y3 = x2 * sz + y1 * cz
  return [x3, y3, z2]
}

function writePoint(
  pos: Float32Array,
  col: Float32Array,
  idx: number,
  x: number,
  y: number,
  z: number,
  color: ColorRGB
) {
  const i3 = idx * 3
  pos[i3] = x
  pos[i3 + 1] = y
  pos[i3 + 2] = z
  col[i3] = color[0]
  col[i3 + 1] = color[1]
  col[i3 + 2] = color[2]
}

function findDenseRange(coverage: Uint16Array): [number, number] {
  let peak = 0
  for (let i = 0; i < coverage.length; i++) peak = Math.max(peak, coverage[i])

  const threshold = Math.max(2, Math.floor(peak * 0.01))
  let bestStart = 0
  let bestEnd = -1
  let currentStart = -1

  for (let i = 0; i <= coverage.length; i++) {
    const active = i < coverage.length && coverage[i] >= threshold
    if (active && currentStart < 0) currentStart = i
    if (!active && currentStart >= 0) {
      if (i - currentStart > bestEnd - bestStart) {
        bestStart = currentStart
        bestEnd = i - 1
      }
      currentStart = -1
    }
  }

  return bestEnd >= bestStart ? [bestStart, bestEnd] : [0, coverage.length - 1]
}

// Stage 0 (Hero): dense sampling of the real GLINTFOX logo mark.
function generateLogoMark(count: number, rand: () => number, logoImageData: ImageData): ParticleStage {
  if (!logoImageData) throw new Error("Logo image data is required for the hero particle stage.")

  const { data, width, height } = logoImageData
  const columnCoverage = new Uint16Array(width)
  const rowCoverage = new Uint16Array(height)

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 3] < 32) continue
      columnCoverage[x]++
      rowCoverage[y]++
    }
  }

  const [minX, maxX] = findDenseRange(columnCoverage)
  const [minY, maxY] = findDenseRange(rowCoverage)
  const boxWidth = maxX - minX + 1
  const boxHeight = maxY - minY + 1
  const candidatePixels = new Uint32Array(boxWidth * boxHeight)
  let candidateCount = 0

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const pixelIndex = (y * width + x) * 4
      if (data[pixelIndex + 3] >= 32) candidatePixels[candidateCount++] = pixelIndex
    }
  }

  if (candidateCount === 0) throw new Error("The GLINTFOX logo contains no visible pixels.")

  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const logoHeight = 3.7
  const logoWidth = logoHeight * (boxWidth / boxHeight)
  const centerX = (minX + maxX) * 0.5
  const centerY = (minY + maxY) * 0.5

  for (let i = 0; i < count; i++) {
    let pixelIndex: number
    do {
      pixelIndex = candidatePixels[Math.floor(rand() * candidateCount)]
    } while (rand() > data[pixelIndex + 3] / 255)

    const x = (pixelIndex / 4) % width
    const y = Math.floor(pixelIndex / 4 / width)
    const i3 = i * 3
    pos[i3] = ((x - centerX) / boxWidth) * logoWidth
    pos[i3 + 1] = ((centerY - y) / boxHeight) * logoHeight
    pos[i3 + 2] = (rand() - 0.5) * 0.12
    col[i3] = data[pixelIndex] / 255
    col[i3 + 1] = data[pixelIndex + 1] / 255
    col[i3 + 2] = data[pixelIndex + 2] / 255
  }

  return { pos, col }
}

// Stage 1 (Mission Transition): Dynamic Creative Motion Dispersion
function generateCreativeStream(count: number, rand: () => number): ParticleStage {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    const t = rand()
    const angle = rand() * Math.PI * 2
    const band = Math.sin(t * Math.PI * 3.0 + angle) * 0.85
    const x = (rand() - 0.5) * 10.4 + Math.cos(angle) * 0.65
    const y = (rand() - 0.5) * 5.8 + band * 0.45
    const z = (rand() - 0.5) * 4.4 - 0.3

    const pick = rand()
    let c: ColorRGB
    if (pick < 0.34) c = mixColor(GOLD, ORANGE, rand())
    else if (pick < 0.72) c = mixColor(CYAN, COBALT, rand())
    else if (pick < 0.9) c = mixColor(MAGENTA, ORANGE, rand())
    else c = mixColor(GOLD, WHITE_HOT, rand() * 0.4)

    writePoint(pos, col, i, x, y, z, c)
  }

  return { pos, col }
}

// Stage 2 (Agency / Why Us): 3D Cinema & CGI Production Camera Rig
function generateCinemaRig(count: number, rand: () => number): ParticleStage {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    const p = i / count
    let x = 0
    let y = 0
    let z = 0
    let c: ColorRGB = GOLD

    if (p < 0.34) {
      const face = Math.floor(rand() * 6)
      const u = (rand() - 0.5) * 2
      const v = (rand() - 0.5) * 2
      const bw = 0.68
      const bh = 0.52
      const bd = 0.95
      if (face === 0) { x = bw; y = u * bh; z = v * bd }
      else if (face === 1) { x = -bw; y = u * bh; z = v * bd }
      else if (face === 2) { x = u * bw; y = bh; z = v * bd }
      else if (face === 3) { x = u * bw; y = -bh; z = v * bd }
      else if (face === 4) { x = u * bw; y = v * bh; z = bd }
      else { x = u * bw; y = v * bh; z = -bd }
      c = mixColor(GOLD, ORANGE, (z + bd) / (2 * bd))
    } else if (p < 0.56) {
      const reelIdx = rand() > 0.5 ? 1 : -1
      const angle = rand() * Math.PI * 2
      const r = 0.14 + Math.sqrt(rand()) * 0.44
      const thickness = (rand() - 0.5) * 0.22
      x = thickness
      y = 0.98 + Math.sin(angle) * r
      z = reelIdx * 0.46 + Math.cos(angle) * r
      c = r > 0.46 ? GOLD : r < 0.24 ? MAGENTA : mixColor(ORANGE, COBALT, 0.35)
    } else if (p < 0.84) {
      const u = rand()
      const angle = rand() * Math.PI * 2
      const isMatteBox = u > 0.82 && rand() > 0.45
      if (isMatteBox) {
        const side = Math.floor(rand() * 4)
        const s = (rand() - 0.5) * 1.15
        const depth = 1.85 + (rand() - 0.5) * 0.25
        if (side === 0) { x = 0.62; y = s * 0.78; z = depth }
        else if (side === 1) { x = -0.62; y = s * 0.78; z = depth }
        else if (side === 2) { x = s * 0.95; y = 0.46; z = depth }
        else { x = s * 0.95; y = -0.46; z = depth }
        c = mixColor(COBALT, CYAN, 0.6)
      } else {
        const radius = 0.38 + Math.sin(u * Math.PI * 0.6) * 0.14
        x = Math.cos(angle) * radius
        y = Math.sin(angle) * radius
        z = 0.96 + u * 0.86
        c = u > 0.72 ? mixColor(CYAN, WHITE_HOT, (u - 0.72) * 2.2) : mixColor(COBALT, CYAN, u)
      }
    } else {
      const u = rand()
      const angle = rand() * Math.PI * 2
      const spread = (0.38 + u * 0.92) * (0.7 + rand() * 0.3)
      x = Math.cos(angle) * spread
      y = Math.sin(angle) * spread
      z = 1.9 + u * 1.35
      c = mixColor(CYAN, MAGENTA, u * 0.65)
    }

    const [rx, ry, rz] = rotatePoint(x, y, z, 0.16, 0.62, -0.08)
    writePoint(pos, col, i, rx, ry, rz, c)
  }

  return { pos, col }
}

// Stage 3 (Solutions & Cases): 3D Floating Case Frames & Kinetic Motion Spline
function generateCaseShowcase(count: number, rand: () => number): ParticleStage {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    const p = i / count
    let x = 0
    let y = 0
    let z = 0
    let c: ColorRGB = GOLD

    if (p < 0.64) {
      const cardIdx = i % 3
      const cx = (cardIdx - 1) * 2.45
      const cy = cardIdx === 1 ? 0.25 : -0.15
      const cz = cardIdx === 1 ? 0.35 : -0.35

      const isEdge = rand() < 0.55
      let lx = (rand() - 0.5) * 1.75
      let ly = (rand() - 0.5) * 2.25
      if (isEdge) {
        const edge = Math.floor(rand() * 4)
        if (edge === 0) ly = 1.12
        else if (edge === 1) ly = -1.12
        else if (edge === 2) lx = -0.87
        else lx = 0.87
      }
      const lz = (rand() - 0.5) * 0.04
      const [rx, ry, rz] = rotatePoint(lx, ly, lz, 0.12, (cardIdx - 1) * -0.24, 0)
      x = cx + rx
      y = cy + ry
      z = cz + rz

      if (cardIdx === 0) c = mixColor(GOLD, ORANGE, rand())
      else if (cardIdx === 1) c = mixColor(CYAN, COBALT, rand())
      else c = mixColor(ORANGE, MAGENTA, rand())
    } else {
      const u = rand()
      const xBase = (u - 0.5) * 8.8
      const phase = u * Math.PI * 2.4
      const ribbon = (rand() - 0.5) * 0.45
      x = xBase
      y = Math.sin(phase) * 1.15 + ribbon * 0.4
      z = Math.cos(phase) * 0.9 - 0.7
      c = u < 0.5 ? mixColor(GOLD, MAGENTA, u * 2) : mixColor(CYAN, COBALT, (u - 0.5) * 2)
    }

    writePoint(pos, col, i, x, y, z, c)
  }

  return { pos, col }
}

// Stage 4 (Area of Expertise / Services): 3D Exponential Growth Bars + Upward Arrow + Orbital Ring
function generateGrowthCatalyst(count: number, rand: () => number): ParticleStage {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)
  const barHeights = [0.65, 1.05, 1.5, 2.0, 2.55]

  for (let i = 0; i < count; i++) {
    const p = i / count
    let x = 0
    let y = 0
    let z = 0
    let c: ColorRGB = CYAN

    if (p < 0.54) {
      const idx = Math.floor(rand() * 5)
      const h = barHeights[idx]
      const bx = (idx - 2) * 0.52
      const bw = 0.18
      const bd = 0.18

      const face = Math.floor(rand() * 5)
      const u = (rand() - 0.5) * 2
      const v = rand()
      const yTop = -1.1 + h
      if (face === 0) { x = bx + u * bw; y = yTop; z = (rand() - 0.5) * 2 * bd }
      else if (face === 1) { x = bx + bw; y = -1.1 + v * h; z = u * bd }
      else if (face === 2) { x = bx - bw; y = -1.1 + v * h; z = u * bd }
      else if (face === 3) { x = bx + u * bw; y = -1.1 + v * h; z = bd }
      else { x = bx + u * bw; y = -1.1 + v * h; z = -bd }

      const tBar = idx / 4
      c = tBar < 0.5 ? mixColor(COBALT, CYAN, tBar * 2) : mixColor(ORANGE, GOLD, (tBar - 0.5) * 2)
      if (idx === 2) c = mixColor(MAGENTA, ORANGE, v)
    } else if (p < 0.8) {
      const u = rand()
      if (u < 0.82) {
        const t = u / 0.82
        const rTube = 0.08 + (rand() - 0.5) * 0.04
        const a = rand() * Math.PI * 2
        x = -1.25 + t * 2.45 + Math.cos(a) * rTube * 0.5
        y = -0.65 + Math.pow(t, 1.55) * 2.25 + Math.sin(a) * rTube
        z = 0.38 + Math.cos(a) * rTube
        c = mixColor(ORANGE, WHITE_HOT, t * 0.65)
      } else {
        const t = (u - 0.82) / 0.18
        const spread = (1 - t) * 0.34
        const a = rand() * Math.PI * 2
        x = 1.2 + t * 0.42
        y = 1.6 + t * 0.36 + Math.cos(a) * spread * 0.7
        z = 0.38 + Math.sin(a) * spread
        c = mixColor(GOLD, WHITE_HOT, 0.45)
      }
    } else {
      const angle = rand() * Math.PI * 2
      const r = 1.72 + (rand() - 0.5) * 0.08
      const lx = Math.cos(angle) * r
      const lz = Math.sin(angle) * r
      const ly = (rand() - 0.5) * 0.05
      ;[x, y, z] = rotatePoint(lx, ly, lz, 0.55, 0.25, -0.34)
      c = mixColor(CYAN, COBALT, rand())
    }

    const [rx, ry, rz] = rotatePoint(x, y, z, 0.14, -0.35, 0.04)
    writePoint(pos, col, i, rx, ry, rz, c)
  }

  return { pos, col }
}

// Stage 5 (Client Voices & Trusted Brands): 3D Interconnected Brand Constellation Network
function generateBrandNetwork(count: number, rand: () => number): ParticleStage {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)

  const nodeCount = 14
  const nodes: Vec3[] = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let n = 0; n < nodeCount; n++) {
    const y = 1 - (n / (nodeCount - 1)) * 2
    const rY = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * n
    const R = 2.05
    nodes.push([Math.cos(theta) * rY * R, y * R * 0.78, Math.sin(theta) * rY * R])
  }

  for (let i = 0; i < count; i++) {
    const p = i / count
    let x = 0
    let y = 0
    let z = 0
    let c: ColorRGB = CYAN

    if (p < 0.38) {
      const nIdx = i % nodeCount
      const node = nodes[nIdx]
      const r = Math.pow(rand(), 1.4) * 0.34
      const theta = rand() * Math.PI * 2
      const phi = Math.acos(2 * rand() - 1)
      x = node[0] + r * Math.sin(phi) * Math.cos(theta)
      y = node[1] + r * Math.cos(phi)
      z = node[2] + r * Math.sin(phi) * Math.sin(theta)
      c = nIdx % 3 === 0 ? mixColor(GOLD, WHITE_HOT, 0.3) : nIdx % 3 === 1 ? CYAN : MAGENTA
    } else if (p < 0.78) {
      const a = Math.floor(rand() * nodeCount)
      const b = (a + 1 + Math.floor(rand() * 4)) % nodeCount
      const t = rand()
      const na = nodes[a]
      const nb = nodes[b]
      const arcLift = Math.sin(t * Math.PI) * 0.18
      x = na[0] + (nb[0] - na[0]) * t + (rand() - 0.5) * 0.03
      y = na[1] + (nb[1] - na[1]) * t + arcLift + (rand() - 0.5) * 0.03
      z = na[2] + (nb[2] - na[2]) * t + (rand() - 0.5) * 0.03
      c = mixColor(CYAN, COBALT, t)
      if (rand() > 0.72) c = mixColor(ORANGE, GOLD, t)
    } else {
      const angle = rand() * Math.PI * 2
      const r = 2.65 + (rand() - 0.5) * 0.16
      const lx = Math.cos(angle) * r
      const lz = Math.sin(angle) * r
      const ly = (rand() - 0.5) * 0.06
      ;[x, y, z] = rotatePoint(lx, ly, lz, 0.45, 0.1, -0.25)
      c = mixColor(GOLD, MAGENTA, Math.abs(Math.sin(angle)))
    }

    const [rx, ry, rz] = rotatePoint(x, y, z, 0.2, 0.25, 0)
    writePoint(pos, col, i, rx, ry, rz, c)
  }

  return { pos, col }
}

// Stage 6 (Contact & Footer): 3D Brand Megaphone & Broadcast Signal Waves
function generateBroadcastBeacon(count: number, rand: () => number): ParticleStage {
  const pos = new Float32Array(count * 3)
  const col = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    const p = i / count
    let x = 0
    let y = 0
    let z = 0
    let c: ColorRGB = GOLD

    if (p < 0.46) {
      const u = rand()
      const angle = rand() * Math.PI * 2
      const radius = 0.18 + Math.pow(u, 1.15) * 0.76
      const shell = u > 0.93 ? 0.96 + rand() * 0.06 : 0.92 + rand() * 0.08
      x = -0.55 + u * 1.65
      y = Math.cos(angle) * radius * shell
      z = Math.sin(angle) * radius * shell
      c = u > 0.85 ? mixColor(GOLD, WHITE_HOT, 0.35) : mixColor(ORANGE, GOLD, u)
      if (u < 0.25) c = mixColor(MAGENTA, ORANGE, u / 0.25)
    } else if (p < 0.62) {
      if (rand() < 0.45) {
        const u = rand()
        const angle = rand() * Math.PI * 2
        const r = 0.24 * Math.sqrt(1 - u * 0.5)
        x = -0.55 - u * 0.35
        y = Math.cos(angle) * r
        z = Math.sin(angle) * r
        c = mixColor(COBALT, CYAN, 0.5)
      } else {
        const t = rand()
        const angle = rand() * Math.PI * 2
        const r = 0.1
        x = -0.22 - t * 0.16 + Math.cos(angle) * r
        y = -0.24 - t * 0.72
        z = Math.sin(angle) * r
        c = COBALT
      }
    } else {
      const waveIdx = i % 3
      const waveX = 1.45 + waveIdx * 0.48
      const waveR = 0.65 + waveIdx * 0.42 + (rand() - 0.5) * 0.06
      const theta = (rand() - 0.5) * Math.PI * 1.15
      const phi = rand() * Math.PI * 2
      x = waveX + Math.cos(theta) * 0.18
      y = Math.sin(theta) * waveR * Math.cos(phi * 0.35)
      z = Math.sin(phi) * waveR * 0.65
      c = waveIdx === 0 ? CYAN : waveIdx === 1 ? mixColor(CYAN, GOLD, 0.5) : MAGENTA
    }

    const [rx, ry, rz] = rotatePoint(x, y, z, 0.15, 2.45, 0.22)
    writePoint(pos, col, i, rx, ry, rz, c)
  }

  return { pos, col }
}

export function buildParticleStages(count: number, logoImageData: ImageData) {
  const rand = createRng(90421)
  const stages: ParticleStage[] = [
    generateLogoMark(count, rand, logoImageData),
    generateCreativeStream(count, rand),
    generateCinemaRig(count, rand),
    generateCaseShowcase(count, rand),
    generateGrowthCatalyst(count, rand),
    generateBrandNetwork(count, rand),
    generateBroadcastBeacon(count, rand),
  ]

  const seeds = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const i3 = i * 3
    seeds[i3] = rand() * Math.PI * 2
    seeds[i3 + 1] = 0.65 + rand() * 1.25
    seeds[i3 + 2] = (rand() - 0.5) * 2.0
  }

  return { stages, seeds }
}
