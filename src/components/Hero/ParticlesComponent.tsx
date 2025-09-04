import React from "react";
import Particles from "react-tsparticles";
import { Engine } from "tsparticles-engine";
import { loadFull } from "tsparticles";

const particlesOptions = {
  fullScreen: { enable: false }, // This is the key change
  fpsLimit: 60,
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "repulse",
      },
      onClick: {
        enable: true,
        mode: "push",
      },
      resize: true,
    },
    modes: {
      repulse: {
        distance: 80,
        duration: 1,
      },
      push: {
        quantity: 4,
      },
    },
  },
  particles: {
    color: { value: "#ff7f00" },
    links: {
      enable: true,
      distance: 150,
      color: "#ff7f00",
      opacity: 0.5,
      width: 1,
    },
    collisions: { enable: true },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: false,
      straight: false,
      outModes: { default: "out" },
      attract: { enable: false, rotateX: 600, rotateY: 1200 },
    },
    number: {
      density: { enable: true, area: 800 },
      value: 50,
    },
    opacity: { value: 0.5, random: true },
    shape: { type: "circle" },
    size: { value: 5, random: true },
  },
  detectRetina: true,
};

export default function ParticlesComponent() {
  const particlesInit = async (main: Engine) => {
    await loadFull(main);
  };

  return (
    <div className="absolute inset-0 z-0">
      <Particles
        id="tsparticles"
        init={particlesInit}
        options={particlesOptions}
        className="h-full"
        style={{ pointerEvents: 'none' }}
      />
    </div>
  );
}