"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function MotionSystem() {
  const [cursorReady, setCursorReady] = useState(false);
  const [cursorHover, setCursorHover] = useState(false);
  const reducedMotion = useReducedMotion();
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const cursorSpring = reducedMotion
    ? { stiffness: 900, damping: 80, mass: 0.2 }
    : { stiffness: 420, damping: 34, mass: 0.45 };
  const smoothX = useSpring(cursorX, cursorSpring);
  const smoothY = useSpring(cursorY, cursorSpring);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: reducedMotion ? 800 : 120,
    damping: reducedMotion ? 90 : 30,
    mass: 0.25,
  });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine) and (hover: hover)");
    if (!media.matches) return;

    document.documentElement.classList.add("has-custom-cursor");
    const handleMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setCursorReady(true);
    };
    const handleOver = (event: PointerEvent) => {
      const target = event.target;
      setCursorHover(target instanceof Element && Boolean(target.closest("a, button, [role='button'], [data-cursor-hover]")));
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    document.addEventListener("pointerover", handleOver, { passive: true });

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("pointerover", handleOver);
    };
  }, [cursorX, cursorY]);

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
    });
    const updateScrollTrigger = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) return;

    const listenerCleanups: Array<() => void> = [];
    const context = gsap.context(() => {
      const revealTargets = gsap.utils.toArray<HTMLElement>(
        "main section:not(#home) h2, main section:not(#home) article",
      );

      revealTargets.forEach((element, index) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        // Keep content visible by default; animate only a subtle upward movement.
        gsap.from(element, {
          y: 24,
          duration: 0.6,
          delay: (index % 4) * 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal-image]").forEach((element) => {
        if (element.getBoundingClientRect().top < window.innerHeight * 0.92) return;
        // Avoid clip-path hiding; use a gentle scale only.
        gsap.from(element, {
          scale: 1.02,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("#home [data-parallax]").forEach((element) => {
        gsap.to(element, {
          yPercent: Number(element.dataset.parallax) || -12,
          ease: "none",
          scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: 0.7 },
        });
      });

      if (window.matchMedia("(pointer: fine)").matches) {
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((element) => {
          const move = (event: PointerEvent) => {
            const bounds = element.getBoundingClientRect();
            const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
            const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
            gsap.to(element, { x, y, duration: 0.35, ease: "power3.out", overwrite: true });
          };
          const reset = () => gsap.to(element, { x: 0, y: 0, duration: 0.55, ease: "elastic.out(1, 0.45)", overwrite: true });
          element.addEventListener("pointermove", move, { passive: true });
          element.addEventListener("pointerleave", reset);
          listenerCleanups.push(() => {
            element.removeEventListener("pointermove", move);
            element.removeEventListener("pointerleave", reset);
          });
        });

        gsap.utils.toArray<HTMLElement>("[data-hover-card]").forEach((element) => {
          const enter = () => gsap.to(element, { y: -5, duration: 0.3, ease: "power2.out", overwrite: true });
          const leave = () => gsap.to(element, { y: 0, duration: 0.4, ease: "power2.out", overwrite: true });
          element.addEventListener("pointerenter", enter, { passive: true });
          element.addEventListener("pointerleave", leave, { passive: true });
          listenerCleanups.push(() => {
            element.removeEventListener("pointerenter", enter);
            element.removeEventListener("pointerleave", leave);
          });
        });
      }
    });

    const refreshFrame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(refreshFrame);
      context.revert();
      listenerCleanups.forEach((cleanup) => cleanup());
    };
  }, [reducedMotion]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="scroll-progress"
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
      />
      <motion.div
        aria-hidden="true"
        className={`custom-cursor${cursorHover ? " is-hovering" : ""}`}
        style={{
          x: reducedMotion ? cursorX : smoothX,
          y: reducedMotion ? cursorY : smoothY,
          opacity: cursorReady ? 1 : 0,
        }}
      >
        <span />
      </motion.div>
    </>
  );
}
