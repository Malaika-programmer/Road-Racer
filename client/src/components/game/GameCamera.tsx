import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useRacing } from "@/lib/stores/useRacing";

export function GameCamera() {
  const { camera } = useThree();
  const playerX = useRacing((state) => state.playerX);
  
  const cameraTarget = useRef(new THREE.Vector3(0, 5, 12));
  const cameraLookAt = useRef(new THREE.Vector3(0, 0, -30));
  
  useFrame((_, delta) => {
    const targetX = playerX * 0.4;
    
    cameraTarget.current.x = THREE.MathUtils.lerp(cameraTarget.current.x, targetX, 3 * delta);
    cameraTarget.current.y = 5;
    cameraTarget.current.z = 12;
    
    camera.position.lerp(cameraTarget.current, 5 * delta);
    
    cameraLookAt.current.x = THREE.MathUtils.lerp(cameraLookAt.current.x, targetX, 3 * delta);
    cameraLookAt.current.y = 0;
    cameraLookAt.current.z = -30;
    
    camera.lookAt(cameraLookAt.current);
  });

  return null;
}
