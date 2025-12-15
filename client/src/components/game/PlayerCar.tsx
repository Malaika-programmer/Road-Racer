import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { useRacing, LANE_WIDTH } from "@/lib/stores/useRacing";

enum Controls {
  left = "left",
  right = "right",
}

export function PlayerCar() {
  const meshRef = useRef<THREE.Group>(null);
  const phase = useRacing((state) => state.phase);
  const playerX = useRacing((state) => state.playerX);
  const setPlayerX = useRacing((state) => state.setPlayerX);
  const hasShield = useRacing((state) => state.hasShield);
  const shieldEndTime = useRacing((state) => state.shieldEndTime);
  const [, getKeys] = useKeyboardControls<Controls>();
  
  const targetX = useRef(playerX);
  const moveSpeed = 8;
  const lerpSpeed = 10;
  const minX = -LANE_WIDTH;
  const maxX = LANE_WIDTH;
  
  useEffect(() => {
    console.log("PlayerCar mounted, controls initialized");
    targetX.current = 0;
  }, []);

  useEffect(() => {
    if (phase === "ready") {
      targetX.current = 0;
      if (meshRef.current) {
        meshRef.current.position.x = 0;
      }
      setPlayerX(0);
    }
  }, [phase, setPlayerX]);

  useFrame((_, delta) => {
    if (phase !== "playing" || !meshRef.current) return;
    
    const keys = getKeys();
    
    if (keys.left) {
      targetX.current = Math.max(targetX.current - moveSpeed * delta, minX);
    }
    if (keys.right) {
      targetX.current = Math.min(targetX.current + moveSpeed * delta, maxX);
    }
    
    const currentX = meshRef.current.position.x;
    const newX = THREE.MathUtils.lerp(currentX, targetX.current, lerpSpeed * delta);
    meshRef.current.position.x = newX;
    setPlayerX(newX);
  });

  const shieldActive = hasShield && Date.now() < shieldEndTime;

  return (
    <group ref={meshRef} position={[0, 0.5, 0]}>
      {/* Shield effect */}
      {shieldActive && (
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[2.5, 16, 16]} />
          <meshStandardMaterial 
            color="#00aaff" 
            transparent 
            opacity={0.3} 
            emissive="#0088ff"
            emissiveIntensity={0.3}
          />
        </mesh>
      )}
      
      {/* Car body */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[1.8, 0.6, 3.5]} />
        <meshStandardMaterial color="#1e90ff" />
      </mesh>
      
      {/* Car roof/cabin */}
      <mesh position={[0, 0.75, 0.2]} castShadow>
        <boxGeometry args={[1.4, 0.5, 1.8]} />
        <meshStandardMaterial color="#1a7ad9" />
      </mesh>
      
      {/* Front windshield */}
      <mesh position={[0, 0.7, -0.6]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[1.3, 0.4, 0.1]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </mesh>
      
      {/* Rear windshield */}
      <mesh position={[0, 0.7, 1]} rotation={[0.3, 0, 0]}>
        <boxGeometry args={[1.3, 0.4, 0.1]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.7} />
      </mesh>
      
      {/* Wheels */}
      <Wheel position={[-0.9, -0.1, -1]} />
      <Wheel position={[0.9, -0.1, -1]} />
      <Wheel position={[-0.9, -0.1, 1]} />
      <Wheel position={[0.9, -0.1, 1]} />
      
      {/* Headlights */}
      <mesh position={[-0.6, 0.2, -1.8]}>
        <boxGeometry args={[0.3, 0.15, 0.1]} />
        <meshStandardMaterial color="#ffff99" emissive="#ffff00" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.6, 0.2, -1.8]}>
        <boxGeometry args={[0.3, 0.15, 0.1]} />
        <meshStandardMaterial color="#ffff99" emissive="#ffff00" emissiveIntensity={0.5} />
      </mesh>
      
      {/* Taillights */}
      <mesh position={[-0.6, 0.2, 1.8]}>
        <boxGeometry args={[0.3, 0.15, 0.1]} />
        <meshStandardMaterial color="#ff3333" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[0.6, 0.2, 1.8]}>
        <boxGeometry args={[0.3, 0.15, 0.1]} />
        <meshStandardMaterial color="#ff3333" emissive="#ff0000" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Wheel({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0, 0, Math.PI / 2]}>
      <cylinderGeometry args={[0.3, 0.3, 0.2, 16]} />
      <meshStandardMaterial color="#222222" />
    </mesh>
  );
}
