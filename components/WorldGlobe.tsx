"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WorldGlobe.module.css";

const DUBAI_LATITUDE = 25.27508;
const DUBAI_LONGITUDE = 55.346435;
const RADIUS = 2;

export default function WorldGlobe() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const host = canvasHostRef.current;
    if (!section || !host) return;

    let disposed = false;
    let cleanupScene: (() => void) | undefined;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const THREE = await import("three");
        if (disposed) return;

        let renderer: InstanceType<typeof THREE.WebGLRenderer>;
        try {
          renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        } catch {
          section.dataset.arrived = "true";
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.25;
        renderer.domElement.className = styles.canvas;
        renderer.domElement.setAttribute("aria-hidden", "true");
        host.appendChild(renderer.domElement);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 30);
        camera.position.set(0, 0, 7.4);

        scene.add(new THREE.AmbientLight(0xffffff, 1.1));
        const sunlight = new THREE.DirectionalLight(0xffe3b5, 2.4);
        sunlight.position.set(3, 2, 5);
        scene.add(sunlight);

        const tilt = new THREE.Group();
        const spin = new THREE.Group();
        tilt.add(spin);
        scene.add(tilt);
        tilt.rotation.x = THREE.MathUtils.degToRad(DUBAI_LATITUDE);

        const sphereGeometry = new THREE.SphereGeometry(RADIUS, 64, 48);
        const earthMaterial = new THREE.MeshPhongMaterial({
          color: 0xd7bf98,
          shininess: 8,
          specular: 0x493b2b,
        });
        spin.add(new THREE.Mesh(sphereGeometry, earthMaterial));

        const gridGeometry = new THREE.SphereGeometry(RADIUS + 0.012, 36, 18);
        const gridMaterial = new THREE.MeshBasicMaterial({
          color: 0xd6ad70,
          wireframe: true,
          transparent: true,
          opacity: 0.14,
          depthWrite: false,
        });
        spin.add(new THREE.Mesh(gridGeometry, gridMaterial));

        const latitude = THREE.MathUtils.degToRad(DUBAI_LATITUDE);
        const longitude = THREE.MathUtils.degToRad(DUBAI_LONGITUDE);
        const phi = Math.PI + longitude;
        const markerDirection = new THREE.Vector3(
          -Math.cos(latitude) * Math.cos(phi),
          Math.sin(latitude),
          Math.cos(latitude) * Math.sin(phi)
        );

        const markerGeometry = new THREE.SphereGeometry(0.055, 16, 12);
        const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xffd28f });
        const marker = new THREE.Mesh(markerGeometry, markerMaterial);
        marker.position.copy(markerDirection).multiplyScalar(RADIUS + 0.07);
        spin.add(marker);

        const ringGeometry = new THREE.RingGeometry(0.1, 0.13, 32);
        const ringMaterial = new THREE.MeshBasicMaterial({
          color: 0xffd28f,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
        });
        const markerRing = new THREE.Mesh(ringGeometry, ringMaterial);
        markerRing.position.copy(markerDirection).multiplyScalar(RADIUS + 0.035);
        markerRing.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), markerDirection);
        spin.add(markerRing);

        const finalYaw = (3 * Math.PI) / 2 - longitude;
        const initialYaw = finalYaw - Math.PI * 1.5;
        let progress = reducedMotion.matches ? 1 : 0;

        const render = () => renderer.render(scene, camera);
        const update = () => {
          const currentProgress = reducedMotion.matches ? 1 : progress;
          spin.rotation.y = initialYaw + (finalYaw - initialYaw) * currentProgress;
          section.dataset.arrived = String(currentProgress > 0.8);
          render();
        };

        const resize = () => {
          const { width, height } = host.getBoundingClientRect();
          if (!width || !height) return;
          camera.aspect = width / height;
          camera.updateProjectionMatrix();
          renderer.setSize(width, height, false);
          render();
        };

        const resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();

        gsap.registerPlugin(ScrollTrigger);
        const scrollTrigger = ScrollTrigger.create({
          trigger: section,
          start: "top bottom",
          end: "bottom bottom",
          onUpdate: (self) => {
            progress = self.progress;
            update();
          },
        });
        progress = scrollTrigger.progress;
        update();

        const onMotionChange = () => update();
        reducedMotion.addEventListener("change", onMotionChange);

        const texture = new THREE.TextureLoader().load(
          "/earth-blue-marble.webp",
          () => {
            if (disposed) return;
            texture.colorSpace = THREE.SRGBColorSpace;
            earthMaterial.map = texture;
            earthMaterial.needsUpdate = true;
            host.dataset.ready = "true";
            update();
          }
        );

        cleanupScene = () => {
          scrollTrigger.kill();
          resizeObserver.disconnect();
          reducedMotion.removeEventListener("change", onMotionChange);
          texture.dispose();
          sphereGeometry.dispose();
          earthMaterial.dispose();
          gridGeometry.dispose();
          gridMaterial.dispose();
          markerGeometry.dispose();
          markerMaterial.dispose();
          ringGeometry.dispose();
          ringMaterial.dispose();
          renderer.dispose();
          renderer.domElement.remove();
        };
      },
      { rootMargin: "250px" }
    );

    observer.observe(section);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanupScene?.();
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.globeSection} aria-labelledby="globe-title">
      <div className={styles.stickyFrame}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Our place in the world</span>
            <h2 id="globe-title">Find us in <span>Dubai.</span></h2>
            <p>Visit us in ESSAB STEEL - WAREHOUSE NO. 09 - Arqoub Industrial - Sharjah - United Arab Emirates.</p>
            <div className={styles.locationCard}>
              <span className={styles.locationDot} aria-hidden="true" />
              <div>
                <strong>Sharjah - United Arab Emirates</strong>
                <a
                  href="https://maps.app.goo.gl/pNC462ku3jkNwRoh8"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open directions <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <span className={styles.scrollHint}>Scroll to locate us</span>
          </div>
          <div className={styles.visual}>
            <div className={styles.orbit} aria-hidden="true" />
            <div ref={canvasHostRef} className={styles.canvasHost} role="img" aria-label="Rotating Earth showing our location in Abu Hail, Dubai">
              <div className={styles.staticGlobe} aria-hidden="true" />
            </div>
            <div className={styles.globeLabel}>DUBAI <span>●</span> UAE</div>
            <a
              className={styles.imageCredit}
              href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-map/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Earth imagery: Yaseen ART & DECOR LCC
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
