import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCanvas() {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current) return
    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    // Globe - wireframe
    const globeGeometry = new THREE.SphereGeometry(1.5, 32, 32)
    const globeMaterial = new THREE.MeshBasicMaterial({ color: 0x1565C0, wireframe: true, transparent: true, opacity: 0.12 })
    const globe = new THREE.Mesh(globeGeometry, globeMaterial)
    scene.add(globe)

    // Inner globe
    const innerGeometry = new THREE.SphereGeometry(1.48, 32, 32)
    const innerMaterial = new THREE.MeshPhongMaterial({ color: 0xE3F2FD, transparent: true, opacity: 0.25, shininess: 10 })
    const innerGlobe = new THREE.Mesh(innerGeometry, innerMaterial)
    scene.add(innerGlobe)

    // Continent overlay
    const continentGeometry = new THREE.SphereGeometry(1.51, 16, 16)
    const continentMaterial = new THREE.MeshBasicMaterial({ color: 0x0D9668, wireframe: true, transparent: true, opacity: 0.06 })
    const continentMesh = new THREE.Mesh(continentGeometry, continentMaterial)
    scene.add(continentMesh)

    // Orbiting solar panels
    const panels = []
    for (let i = 0; i < 6; i++) {
      const panelGeometry = new THREE.PlaneGeometry(0.2, 0.15)
      const panelMaterial = new THREE.MeshPhongMaterial({ color: 0x1565C0, transparent: true, opacity: 0.6, side: THREE.DoubleSide, emissive: 0x1565C0, emissiveIntensity: 0.2 })
      const panel = new THREE.Mesh(panelGeometry, panelMaterial)
      const edges = new THREE.EdgesGeometry(panelGeometry)
      const edgeMaterial = new THREE.LineBasicMaterial({ color: 0x42A5F5, transparent: true, opacity: 0.8 })
      panel.add(new THREE.LineSegments(edges, edgeMaterial))
      const orbitRadius = 2.2 + Math.random() * 0.6
      const speed = 0.3 + Math.random() * 0.4
      const inclination = (Math.random() - 0.5) * Math.PI * 0.6
      const phase = (Math.PI * 2 * i) / 6
      panels.push({ mesh: panel, orbitRadius, speed, inclination, phase })
      scene.add(panel)
    }

    // Particles
    const particleCount = 250
    const particleGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 15
      positions[i * 3 + 1] = (Math.random() - 0.5) * 15
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const particleMaterial = new THREE.PointsMaterial({ color: 0x1565C0, size: 0.03, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, sizeAttenuation: true })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    // Lights
    scene.add(new THREE.PointLight(0x1565C0, 2, 10).translateTo ? new THREE.PointLight(0x1565C0, 2, 10) : (() => { const l = new THREE.PointLight(0x1565C0, 2, 10); l.position.set(3, 2, 3); return l })())
    scene.add((() => { const l = new THREE.PointLight(0x0D9668, 1.5, 10); l.position.set(-3, -1, 2); return l })())
    scene.add(new THREE.AmbientLight(0x1565C0, 0.3))

    let animationId
    const clock = new THREE.Clock()
    const animate = () => {
      animationId = requestAnimationFrame(animate)
      const elapsed = clock.getElapsedTime()
      globe.rotation.y = elapsed * 0.15
      innerGlobe.rotation.y = elapsed * 0.15
      continentMesh.rotation.y = elapsed * 0.12
      panels.forEach(p => {
        const angle = elapsed * p.speed + p.phase
        p.mesh.position.x = Math.cos(angle) * p.orbitRadius
        p.mesh.position.z = Math.sin(angle) * p.orbitRadius * 0.5
        p.mesh.position.y = Math.sin(angle + p.inclination) * p.orbitRadius * 0.3
        p.mesh.lookAt(0, 0, 0)
      })
      const posArray = particles.geometry.attributes.position.array
      for (let i = 0; i < particleCount; i++) {
        posArray[i * 3 + 1] += Math.sin(elapsed + i) * 0.0005
        posArray[i * 3] += Math.cos(elapsed * 0.5 + i) * 0.0003
      }
      particles.geometry.attributes.position.needsUpdate = true
      particles.rotation.y = elapsed * 0.02
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', handleResize)
    return () => { cancelAnimationFrame(animationId); window.removeEventListener('resize', handleResize); renderer.dispose(); if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement) }
  }, [])

  return <div ref={containerRef} style={{ position: 'absolute', inset: 0, zIndex: 0 }} />
}
