import React, { useRef } from "react";

export default function ParallaxLogo() {
  const logoRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - left - width / 2;
    const y = e.clientY - top - height / 2;
    if (logoRef.current) {
      logoRef.current.style.transform = `translate(${x / 10}px, ${y / 10}px)`;
    }
  };

  const handleMouseLeave = () => {
    if (logoRef.current) {
      logoRef.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ display: "inline-block", perspective: "500px" }}
    >
      <div
        ref={logoRef}
        style={{
          transition: "transform 0.2s cubic-bezier(.03,.98,.52,.99)",
          willChange: "transform",
        }}
      >
        <img src="/socialers-logo-clean.png" alt="The Socialers Logo" style={{ width: 96, height: 96, borderRadius: '50%' }} />
      </div>
    </div>
  );
} 