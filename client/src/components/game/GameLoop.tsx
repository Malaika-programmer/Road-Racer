import { useFrame } from "@react-three/fiber";
import { useRacing } from "@/lib/stores/useRacing";

export function GameLoop() {
  const phase = useRacing((state) => state.phase);
  const updateScore = useRacing((state) => state.updateScore);
  const increaseSpeed = useRacing((state) => state.increaseSpeed);

  useFrame((_, delta) => {
    if (phase !== "playing") return;
    
    updateScore(delta);
    increaseSpeed(delta);
  });

  return null;
}
