"use client";

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import bgTexture from '../../aseets/bg_texture.svg';

const AmbientBackground = () => {
  const bgRef = useRef<HTMLDivElement>(null);

  // No animation for background texture

  return (
    <div
      ref={bgRef}
      className="fixed inset-0 pointer-events-none z-[-1]"
      style={{
        backgroundImage: `url(${bgTexture.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    />

  );
};

export default AmbientBackground;