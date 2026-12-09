"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { buildParticleStages } from "@/lib/three/particleShapes"

gsap.registerPlugin(ScrollTrigger)

// Desktop X-anchors per stage so 3D shapes frame editorial copy cleanly
const STAGE_OFFSETS_X = [1.85, 0.0, -1.9, 0.0, 1.85, 0.0, 1.65]
const STAGE_OFFSETS_Y = [0.05, 0.0, 0.0, 0.0, 0.0, 0.05, 0.0]
const STAGE_SCATTER = [0.35, 1.55, 0.55, 0.85, 0.55, 0.7, 0.5]

// Hover effect timing (delay before engaging + smooth transition duration)
const HOVER_DELAY_MS = 140
const HOVER_DURATION_S = 0.65

const PARTICLE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aTargetPos;
  attribute vec3 aColorFrom;
  attribute vec3 aColorTo;
  attribute vec3 aSeed;

  uniform float uMix;
  uniform float uTime;
  uniform float uScatter;
  uniform float uPixelRatio;
  uniform float uBaseSize;
  uniform vec2 uOffset;
  uniform vec2 uMouse;
  uniform vec2 uCursorNdc;
  uniform float uAspect;
  uniform float uCursorActive;
  uniform float uMotionScale;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float t = smoothstep(0.0, 1.0, uMix);
    vec3 pos = mix(position, aTargetPos, t);

    // Mid-transition organic swirl & dispersion
    float arc = sin(t * 3.14159265);
    float phase = aSeed.x + uTime * 0.75 * uMotionScale;
    vec3 swirl = vec3(
      sin(phase + pos.y * 1.7) * cos(aSeed.z * 3.14),
      cos(phase * 0.85 + pos.x * 1.5) * sin(aSeed.x),
      sin(phase * 1.15 + pos.z * 1.6)
    );
    pos += swirl * (arc * uScatter + 0.045 * uMotionScale);

    // Stage offset & subtle mouse parallax
    pos.xy += uOffset;
    pos.x += uMouse.x * 0.14 * uMotionScale;
    pos.y += uMouse.y * 0.1 * uMotionScale;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vec4 clipPos = projectionMatrix * mvPosition;
    vec2 ndc = clipPos.xy / max(0.0001, clipPos.w);

    // Exact screen-space cursor repulsion aligned 1:1 with the mouse pointer
    vec2 cursorDelta = ndc - uCursorNdc;
    cursorDelta.x *= uAspect;
    float screenDist = length(cursorDelta);
    float falloff = smoothstep(0.28, 0.0, screenDist);
    float push = falloff * falloff * 0.18 * uMotionScale * uCursorActive;
    vec2 pushDir = normalize(cursorDelta + vec2(0.0001));
    mvPosition.xy += pushDir * push;

    gl_Position = projectionMatrix * mvPosition;

    float depthScale = 1.0 / max(0.8, -mvPosition.z);
    gl_PointSize = clamp(uBaseSize * aSeed.y * uPixelRatio * depthScale, 1.8, 26.0);

    vColor = mix(aColorFrom, aColorTo, t);
    float shimmer = 0.86 + 0.14 * sin(uTime * 1.8 * uMotionScale + aSeed.x * 4.0);
    vAlpha = shimmer * smoothstep(14.0, 2.2, -mvPosition.z);
  }
`

const PARTICLE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    float core = exp(-d * d * 4.4);
    float halo = pow(1.0 - d, 2.0) * 0.62;
    float intensity = core + halo;

    vec3 finalColor = mix(vColor, vec3(1.0), core * 0.28);
    gl_FragColor = vec4(finalColor, intensity * vAlpha * 0.58);
  }
`

const STAR_VERTEX_SHADER = /* glsl */ `
  attribute float aPhase;
  attribute float aScale;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uMouse;
  varying float vTwinkle;

  void main() {
    vec3 pos = position;
    pos.x += uMouse.x * 0.18;
    pos.y += uMouse.y * 0.12;
    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp(aScale * uPixelRatio * (5.5 / max(1.0, -mvPosition.z)), 1.0, 5.5);
    vTwinkle = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * (0.8 + aScale * 0.4) + aPhase));
  }
`

const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying float vTwinkle;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (d > 1.0) discard;
    float alpha = exp(-d * d * 4.0) * vTwinkle * 0.48;
    gl_FragColor = vec4(0.86, 0.91, 1.0, alpha);
  }
`

function ParticleRenderer({ logoImageData }: { logoImageData: ImageData }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const isMobile = window.innerWidth < 768
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const particleCount = isMobile ? 5500 : 9600
    const starCount = isMobile ? 900 : 1800

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      })
    } catch {
      return
    }

    renderer.setClearColor(0x050507, 1)
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(window.innerWidth, window.innerHeight, false)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 50)
    camera.position.z = isMobile ? 8.2 : 6.4

    // 1. Twinkling Starfield Layer
    const starPos = new Float32Array(starCount * 3)
    const starPhase = new Float32Array(starCount)
    const starScale = new Float32Array(starCount)
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 26
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 18
      starPos[i * 3 + 2] = -2.5 - Math.random() * 14
      starPhase[i] = Math.random() * Math.PI * 2
      starScale[i] = 0.6 + Math.random() * 1.4
    }
    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3))
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhase, 1))
    starGeo.setAttribute("aScale", new THREE.BufferAttribute(starScale, 1))
    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uMouse: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const stars = new THREE.Points(starGeo, starMat)
    scene.add(stars)

    // 2. Main Morphing 3D Particle System
    const { stages, seeds } = buildParticleStages(particleCount, logoImageData)
    const posAttrs = stages.map((s) => new THREE.BufferAttribute(s.pos, 3))
    const colAttrs = stages.map((s) => new THREE.BufferAttribute(s.col, 3))

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute("position", posAttrs[0])
    geometry.setAttribute("aTargetPos", posAttrs[1])
    geometry.setAttribute("aColorFrom", colAttrs[0])
    geometry.setAttribute("aColorTo", colAttrs[1])
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 3))

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uMix: { value: 0 },
        uTime: { value: 0 },
        uScatter: { value: STAGE_SCATTER[0] },
        uPixelRatio: { value: pixelRatio },
        uBaseSize: { value: isMobile ? 16.0 : 18.5 },
        uOffset: {
          value: new THREE.Vector2(
            isMobile ? 0 : STAGE_OFFSETS_X[0],
            isMobile ? -0.35 : STAGE_OFFSETS_Y[0]
          ),
        },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uCursorNdc: { value: new THREE.Vector2(0, 0) },
        uAspect: { value: window.innerWidth / window.innerHeight },
        uCursorActive: { value: 0 },
        uMotionScale: { value: prefersReducedMotion ? 0.15 : 1.0 },
      },
      vertexShader: PARTICLE_VERTEX_SHADER,
      fragmentShader: PARTICLE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })

    const points = new THREE.Points(geometry, material)
    scene.add(points)

    const scrollState = { targetProgress: 0, currentProgress: 0 }
    const mouseTarget = new THREE.Vector2(0, 0)
    const mouseCurrent = new THREE.Vector2(0, 0)
    const cursorNdcTarget = new THREE.Vector2(0, 0)
    const cursorNdcCurrent = new THREE.Vector2(0, 0)
    let cursorActiveTarget = 0
    let cursorActiveCurrent = 0
    let hoverDelayTimer: ReturnType<typeof setTimeout> | null = null
    let hoverPending = false
    let activeSegment = 0

    const scrollTrigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollState.targetProgress = self.progress * (stages.length - 1)
      },
    })

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = -((e.clientY / window.innerHeight) * 2 - 1)
      mouseTarget.set(nx, ny)
      cursorNdcTarget.set(nx, ny)

      if (cursorActiveTarget === 0 && !hoverPending) {
        hoverPending = true
        hoverDelayTimer = setTimeout(() => {
          cursorActiveTarget = 1
          hoverPending = false
        }, HOVER_DELAY_MS)
      }
    }
    const handlePointerLeave = () => {
      if (hoverDelayTimer) {
        clearTimeout(hoverDelayTimer)
        hoverDelayTimer = null
      }
      hoverPending = false
      cursorActiveTarget = 0
    }
    window.addEventListener("pointermove", handlePointerMove, { passive: true })
    document.addEventListener("pointerleave", handlePointerLeave)

    let mobileFlag = isMobile
    const handleResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      mobileFlag = w < 768
      const pr = Math.min(window.devicePixelRatio || 1, 2)
      renderer.setPixelRatio(pr)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z = mobileFlag ? 8.2 : 6.4
      camera.updateProjectionMatrix()
      material.uniforms.uPixelRatio.value = pr
      material.uniforms.uBaseSize.value = mobileFlag ? 16.0 : 18.5
      material.uniforms.uAspect.value = w / h
      starMat.uniforms.uPixelRatio.value = pr
      ScrollTrigger.refresh()
    }
    window.addEventListener("resize", handleResize)

    const clock = new THREE.Clock()
    let prevElapsed = 0
    let rafId = 0

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()
      const dt = Math.min(elapsed - prevElapsed, 0.1)
      prevElapsed = elapsed

      scrollState.currentProgress +=
        (scrollState.targetProgress - scrollState.currentProgress) * 0.085

      const clamped = Math.max(0, Math.min(stages.length - 1, scrollState.currentProgress))
      const seg = Math.min(stages.length - 2, Math.floor(clamped))
      const localMix = clamped - seg

      if (seg !== activeSegment) {
        activeSegment = seg
        geometry.setAttribute("position", posAttrs[seg])
        geometry.setAttribute("aTargetPos", posAttrs[seg + 1])
        geometry.setAttribute("aColorFrom", colAttrs[seg])
        geometry.setAttribute("aColorTo", colAttrs[seg + 1])
      }

      // Frame-rate independent exponential smoothing driven by HOVER_DURATION_S
      const hoverLerp = 1 - Math.exp((-dt * 3.5) / HOVER_DURATION_S)
      const activeLerp = 1 - Math.exp((-dt * 2.5) / HOVER_DURATION_S)

      mouseCurrent.x += (mouseTarget.x - mouseCurrent.x) * 0.08
      mouseCurrent.y += (mouseTarget.y - mouseCurrent.y) * 0.08
      cursorNdcCurrent.x += (cursorNdcTarget.x - cursorNdcCurrent.x) * hoverLerp
      cursorNdcCurrent.y += (cursorNdcTarget.y - cursorNdcCurrent.y) * hoverLerp
      cursorActiveCurrent += (cursorActiveTarget - cursorActiveCurrent) * activeLerp

      const offsetScale = mobileFlag ? 0.0 : 1.0
      const ox =
        (STAGE_OFFSETS_X[seg] + (STAGE_OFFSETS_X[seg + 1] - STAGE_OFFSETS_X[seg]) * localMix) *
        offsetScale
      const oy =
        STAGE_OFFSETS_Y[seg] +
        (STAGE_OFFSETS_Y[seg + 1] - STAGE_OFFSETS_Y[seg]) * localMix +
        (mobileFlag ? -0.35 : 0)
      const scatter =
        STAGE_SCATTER[seg] + (STAGE_SCATTER[seg + 1] - STAGE_SCATTER[seg]) * localMix

      material.uniforms.uMix.value = localMix
      material.uniforms.uTime.value = elapsed
      material.uniforms.uScatter.value = scatter
      material.uniforms.uOffset.value.set(ox, oy)
      material.uniforms.uMouse.value.copy(mouseCurrent)
      material.uniforms.uCursorNdc.value.copy(cursorNdcCurrent)
      material.uniforms.uCursorActive.value = cursorActiveCurrent

      points.rotation.y = Math.sin(elapsed * 0.22) * 0.14 + mouseCurrent.x * 0.12
      points.rotation.x = Math.cos(elapsed * 0.17) * 0.06 - mouseCurrent.y * 0.08

      starMat.uniforms.uTime.value = elapsed
      starMat.uniforms.uMouse.value.copy(mouseCurrent)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      if (hoverDelayTimer) clearTimeout(hoverDelayTimer)
      scrollTrigger.kill()
      window.removeEventListener("pointermove", handlePointerMove)
      document.removeEventListener("pointerleave", handlePointerLeave)
      window.removeEventListener("resize", handleResize)
      geometry.dispose()
      material.dispose()
      starGeo.dispose()
      starMat.dispose()
      renderer.dispose()
    }
  }, [logoImageData])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  )
}

export default function ParticleCanvas() {
  const [logoImageData, setLogoImageData] = useState<ImageData | null>(null)

  useEffect(() => {
    let cancelled = false
    const logo = new Image()

    logo.onload = () => {
      if (cancelled) return
      const sourceCanvas = document.createElement("canvas")
      sourceCanvas.width = logo.naturalWidth
      sourceCanvas.height = logo.naturalHeight
      const context = sourceCanvas.getContext("2d", { willReadFrequently: true })
      if (!context) return

      context.drawImage(logo, 0, 0)
      setLogoImageData(context.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height))
    }
    logo.src = "/logo.png"

    return () => {
      cancelled = true
      logo.onload = null
    }
  }, [])

  return logoImageData ? <ParticleRenderer logoImageData={logoImageData} /> : null
}
