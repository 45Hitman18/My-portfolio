"use client";

import { useEffect } from "react";

export default function BackgroundCanvas() {
  useEffect(() => {
    const updateGlow = (event: MouseEvent) => {
      document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--my", `${event.clientY}px`);
    };

    document.documentElement.style.setProperty("--mx", "50vw");
    document.documentElement.style.setProperty("--my", "20vh");
    window.addEventListener("mousemove", updateGlow);

    return () => window.removeEventListener("mousemove", updateGlow);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: "#0a0a0f",
          backgroundImage:
            "radial-gradient(circle, rgba(255, 255, 255, 0.031) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255, 255, 255, 0.02) 0px, rgba(255, 255, 255, 0.02) 1px, transparent 1px, transparent 6px)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at var(--mx, 50vw) var(--my, 20vh), rgba(0, 245, 196, 0.03), transparent 22%)",
        }}
      />
      <div
        className="absolute -left-40 -top-40 h-[600px] w-[600px] rounded-full blur-3xl"
        style={{
          background: "rgba(0, 245, 196, 0.06)",
          animation: "float-orb 20s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -bottom-40 -right-32 h-[500px] w-[500px] rounded-full blur-3xl"
        style={{
          background: "rgba(123, 97, 255, 0.08)",
          animation: "float-orb-reverse 25s ease-in-out infinite",
        }}
      />
      <div
        className="absolute right-10 top-1/3 h-[400px] w-[400px] rounded-full blur-3xl"
        style={{
          background: "rgba(0, 245, 196, 0.04)",
          animation: "float-orb 30s ease-in-out infinite",
        }}
      />
    </div>
  );
}