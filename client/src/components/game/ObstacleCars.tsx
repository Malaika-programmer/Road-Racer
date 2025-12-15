import { useRef, useCallback } from "react";
import { useFrame } from "@react-three/fiber";
import { useRacing, LANES, OBSTACLE_COLORS, OBSTACLE_TYPES, DIFFICULTY_SETTINGS } from "@/lib/stores/useRacing";

const SPAWN_DISTANCE = -100;
const DESPAWN_DISTANCE = 15;

export function ObstacleCars() {
  const phase = useRacing((state) => state.phase);
  const obstacles = useRacing((state) => state.obstacles);
  const speed = useRacing((state) => state.speed);
  const playerX = useRacing((state) => state.playerX);
  const hasShield = useRacing((state) => state.hasShield);
  const shieldEndTime = useRacing((state) => state.shieldEndTime);
  const difficulty = useRacing((state) => state.difficulty);
  const addObstacle = useRacing((state) => state.addObstacle);
  const updateObstacles = useRacing((state) => state.updateObstacles);
  const end = useRacing((state) => state.end);
  
  const lastSpawnTime = useRef(0);
  const obstacleIdCounter = useRef(0);
  
  const spawnObstacle = useCallback(() => {
    const laneIndex = Math.floor(Math.random() * LANES.length);
    const lane = LANES[laneIndex];
    const color = OBSTACLE_COLORS[Math.floor(Math.random() * OBSTACLE_COLORS.length)];
    const type = OBSTACLE_TYPES[Math.floor(Math.random() * OBSTACLE_TYPES.length)];
    
    const newObstacle = {
      id: `obstacle-${obstacleIdCounter.current++}`,
      x: lane,
      z: SPAWN_DISTANCE,
      lane: laneIndex,
      color,
      type
    };
    
    addObstacle(newObstacle);
  }, [addObstacle]);

  const checkCollision = useCallback((obstacleX: number, obstacleZ: number, type: string): boolean => {
    const playerZ = 0;
    const playerWidth = 1.8;
    const playerLength = 3.5;
    
    let obstacleWidth = 1.6;
    let obstacleLength = 3;
    if (type === "truck") {
      obstacleWidth = 2.0;
      obstacleLength = 5;
    } else if (type === "motorcycle") {
      obstacleWidth = 0.8;
      obstacleLength = 2;
    }
    
    const xOverlap = Math.abs(playerX - obstacleX) < (playerWidth + obstacleWidth) / 2 - 0.3;
    const zOverlap = Math.abs(playerZ - obstacleZ) < (playerLength + obstacleLength) / 2 - 0.3;
    
    return xOverlap && zOverlap;
  }, [playerX]);

  useFrame((state, delta) => {
    if (phase !== "playing") return;
    
    updateObstacles(delta, DESPAWN_DISTANCE);
    
    const settings = DIFFICULTY_SETTINGS[difficulty];
    const spawnInterval = Math.max(0.4, settings.spawnRate - (speed - settings.baseSpeed) * 0.015);
    if (state.clock.elapsedTime - lastSpawnTime.current > spawnInterval) {
      spawnObstacle();
      lastSpawnTime.current = state.clock.elapsedTime;
    }
    
    const shieldActive = hasShield && Date.now() < shieldEndTime;
    
    for (const obstacle of obstacles) {
      if (checkCollision(obstacle.x, obstacle.z, obstacle.type)) {
        if (shieldActive) {
          continue;
        }
        console.log("Collision detected with obstacle:", obstacle.id);
        end();
        return;
      }
    }
  });

  return (
    <group>
      {obstacles.map((obstacle) => {
        if (obstacle.type === "truck") {
          return <TruckObstacle key={obstacle.id} position={[obstacle.x, 0.5, obstacle.z]} color={obstacle.color} />;
        } else if (obstacle.type === "motorcycle") {
          return <MotorcycleObstacle key={obstacle.id} position={[obstacle.x, 0.4, obstacle.z]} color={obstacle.color} />;
        }
        return <CarObstacle key={obstacle.id} position={[obstacle.x, 0.5, obstacle.z]} color={obstacle.color} />;
      })}
    </group>
  );
}

function CarObstacle({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.25, 0]} castShadow>
        <boxGeometry args={[1.6, 0.5, 3]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.65, 0.1]} castShadow>
        <boxGeometry args={[1.2, 0.4, 1.5]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-0.8, 0, -0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.8, 0, -0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[-0.8, 0, 0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0.8, 0, 0.9]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.15, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}

function TruckObstacle({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[2, 0.8, 5]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 1, -1.5]} castShadow>
        <boxGeometry args={[1.8, 0.6, 1.5]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-1, 0, -1.8]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.2, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[1, 0, -1.8]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.2, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[-1, 0, 1.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.2, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[1, 0, 1.5]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.2, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}

function MotorcycleObstacle({ position, color }: { position: [number, number, number]; color: string }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]} castShadow>
        <boxGeometry args={[0.5, 0.4, 2]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0, 0.5, -0.3]} castShadow>
        <boxGeometry args={[0.3, 0.4, 0.6]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
      <mesh position={[0, 0, -0.8]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.1, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
      <mesh position={[0, 0, 0.8]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.25, 0.25, 0.1, 12]} />
        <meshStandardMaterial color="#111111" />
      </mesh>
    </group>
  );
}
