import { useEffect, useRef } from "react";
import { useAudio } from "@/lib/stores/useAudio";
import { useRacing } from "@/lib/stores/useRacing";

export function SoundManager() {
  const { setBackgroundMusic, setHitSound, setSuccessSound, isMuted, backgroundMusic } = useAudio();
  const { phase } = useRacing();
  const engineSoundRef = useRef<HTMLAudioElement | null>(null);
  const crashSoundRef = useRef<HTMLAudioElement | null>(null);
  const prevPhaseRef = useRef(phase);

  useEffect(() => {
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    setBackgroundMusic(bgMusic);

    const hitSound = new Audio("/sounds/hit.mp3");
    hitSound.volume = 0.5;
    setHitSound(hitSound);

    const successSound = new Audio("/sounds/success.mp3");
    successSound.volume = 0.5;
    setSuccessSound(successSound);

    engineSoundRef.current = new Audio("/sounds/background.mp3");
    if (engineSoundRef.current) {
      engineSoundRef.current.loop = true;
      engineSoundRef.current.volume = 0.15;
    }

    crashSoundRef.current = new Audio("/sounds/hit.mp3");
    if (crashSoundRef.current) {
      crashSoundRef.current.volume = 0.6;
    }

    console.log("Sound Manager: Audio elements initialized");

    return () => {
      bgMusic.pause();
      if (engineSoundRef.current) engineSoundRef.current.pause();
    };
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);

  useEffect(() => {
    if (phase === "playing" && prevPhaseRef.current !== "playing") {
      if (!isMuted && backgroundMusic) {
        backgroundMusic.currentTime = 0;
        backgroundMusic.play().catch((e) => console.log("BG music blocked:", e));
      }
      
      if (!isMuted && engineSoundRef.current) {
        engineSoundRef.current.currentTime = 0;
        engineSoundRef.current.play().catch((e) => console.log("Engine sound blocked:", e));
      }
    }
    
    if (phase === "ended" && prevPhaseRef.current === "playing") {
      if (backgroundMusic) {
        backgroundMusic.pause();
      }
      if (engineSoundRef.current) {
        engineSoundRef.current.pause();
      }
      
      if (!isMuted && crashSoundRef.current) {
        crashSoundRef.current.currentTime = 0;
        crashSoundRef.current.play().catch((e) => console.log("Crash sound blocked:", e));
      }
    }
    
    if (phase === "ready") {
      if (backgroundMusic) {
        backgroundMusic.pause();
        backgroundMusic.currentTime = 0;
      }
      if (engineSoundRef.current) {
        engineSoundRef.current.pause();
        engineSoundRef.current.currentTime = 0;
      }
    }

    prevPhaseRef.current = phase;
  }, [phase, isMuted, backgroundMusic]);

  useEffect(() => {
    if (isMuted) {
      if (backgroundMusic) backgroundMusic.pause();
      if (engineSoundRef.current) engineSoundRef.current.pause();
    } else if (phase === "playing") {
      if (backgroundMusic) {
        backgroundMusic.play().catch((e) => console.log("BG music blocked:", e));
      }
      if (engineSoundRef.current) {
        engineSoundRef.current.play().catch((e) => console.log("Engine sound blocked:", e));
      }
    }
  }, [isMuted, phase, backgroundMusic]);

  return null;
}
