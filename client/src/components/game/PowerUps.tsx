import { useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useRacing, LANES } from "@/lib/stores/useRacing";

const SPAWN_DISTANCE = -100;
const DESPAWN_DISTANCE = 15;
const SPAWN_INTERVAL = 8;

export function PowerUps() {
  const phase = useRacing((state) => state.phase);
  const powerUps = useRacing((state) => state.powerUps);
  const speed = useRacing((state) => state.speed);
  const playerX = useRacing((state) => state.playerX);
  const addPowerUp = useRacing((state) => state.addPowerUp);
  const removePowerUp = useRacing((state) => state.removePowerUp);
  const updatePowerUps = useRacing((state) => state.updatePowerUps);
  const activatePowerUp = useRacing((state) => state.activatePowerUp);
  
  const lastSpawnTime = useRef(0);
  const powerUpIdCounter = useRef(0);
  
  const spawnPowerUp = useCallback(() => {
    const laneIndex = Math.floor(Math.random() * LANES.length);
    const lane = LANES[laneIndex];
    const type = Math.random() > 0.5 ? "speed" : "shield";
    
    const newPowerUp = {
      id: `powerup-${powerUpIdCounter.current++}`,
      x: lane,
      z: SPAWN_DISTANCE,
      type: type as "speed" | "shield"
    };
    
    addPowerUp(newPowerUp);
  }, [addPowerUp]);

  const checkPowerUpCollision = useCallback((powerUpX: number, powerUpZ: number): boolean => {
    const playerZ = 0;
    const playerWidth = 1.8;
    const playerLength = 3.5;
    const powerUpSize = 1.5;
    
    const xOverlap = Math.abs(playerX - powerUpX) < (playerWidth + powerUpSize) / 2;
    const zOverlap = Math.abs(playerZ - powerUpZ) < (playerLength + powerUpSize) / 2;
    
    return xOverlap && zOverlap;
  }, [playerX]);

  useFrame((state, delta) => {
    if (phase !== "playing") return;
    
    updatePowerUps(delta, DESPAWN_DISTANCE);
    
    if (state.clock.elapsedTime - lastSpawnTime.current > SPAWN_INTERVAL) {
      spawnPowerUp();
      lastSpawnTime.current = state.clock.elapsedTime;
    }
    
    for (const powerUp of powerUps) {
      if (checkPowerUpCollision(powerUp.x, powerUp.z)) {
        activatePowerUp(powerUp.type);
        removePowerUp(powerUp.id);
        console.log("Power-up collected:", powerUp.type);
      }
    }
  });

  return (
    <group>
      {powerUps.map((powerUp) => (
        <PowerUpItem
          key={powerUp.id}
          position={[powerUp.x, 1, powerUp.z]}
          type={powerUp.type}
        />
      ))}
    </group>
  );
}

function PowerUpItem({ position, type }: { position: [number, number, number]; type: "speed" | "shield" }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 2;
      meshRef.current.position.y = position[1] + Math.sin(Date.now() * 0.003) * 0.2;
    }
  });

  const color = type === "speed" ? "#ffaa00" : "#00aaff";
  const emissiveColor = type === "speed" ? "#ff8800" : "#0088ff";

  return (
    <mesh ref={meshRef} position={position}>
      {type === "speed" ? (
        <octahedronGeometry args={[0.6, 0]} />
      ) : (
        <icosahedronGeometry args={[0.6, 0]} />
      )}
      <meshStandardMaterial 
        color={color} 
        emissive={emissiveColor} 
        emissiveIntensity={0.5}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}
