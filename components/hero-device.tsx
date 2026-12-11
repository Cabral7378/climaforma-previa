"use client";

import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import * as motion from "framer-motion/m";

const imageRoot = `${process.env.NEXT_PUBLIC_BASE_PATH}/images`;

export function HeroDevice() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <motion.img
          className="hero-device"
          src={`${imageRoot}/ar-condicionado.webp`}
          srcSet={`${imageRoot}/ar-condicionado-640.webp 640w, ${imageRoot}/ar-condicionado.webp 1180w`}
          sizes="(max-width: 720px) 91vw, (max-width: 1280px) 59vw, 770px"
          width={1180}
          height={689}
          alt="Unidade interna branca de ar-condicionado split"
          fetchPriority="high"
          initial={{ y: 10 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      </MotionConfig>
    </LazyMotion>
  );
}
