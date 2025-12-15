import { useFrame } from "@react-three/fiber";
import { useRacing } from "@/lib/stores/useRacing";

export function GameLoop() {
  const { phase, updateScore, increaseSpeed } = useRacing();

  useFrame((_, delta) => {
    if (phase !== "playing") return;
    
    updateScore(delta);
    increaseSpeed(delta);
  });

  return null;
}
