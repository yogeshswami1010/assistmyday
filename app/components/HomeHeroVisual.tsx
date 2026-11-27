"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const AnimatedHero = dynamic(() => import("./AxiomWebGL"), { ssr: false });

export default function HomeHeroVisual() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const desktop = matchMedia("(min-width: 761px) and (prefers-reduced-motion: no-preference)");
    const update = () => setAnimated(desktop.matches);
    const timer = window.setTimeout(update, 500);
    desktop.addEventListener("change", update);
    return () => {
      window.clearTimeout(timer);
      desktop.removeEventListener("change", update);
    };
  }, []);
  return animated ? <AnimatedHero /> : (
    <div className="hero-static-mark" aria-hidden="true">
      <Image src="/assistmyday-mark.svg" alt="" width={550} height={435} />
    </div>
  );
}
