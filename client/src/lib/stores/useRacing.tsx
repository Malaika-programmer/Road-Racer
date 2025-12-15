import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "ready" | "playing" | "ended";

interface Obstacle {
  id: string;
  x: number;
  z: number;
  lane: number;
  color: string;
}

interface RacingState {
  phase: GamePhase;
  score: number;
  speed: number;
  baseSpeed: number;
  maxSpeed: number;
  speedIncreaseRate: number;
  playerX: number;
  obstacles: Obstacle[];
  roadOffset: number;
  
  start: () => void;
  restart: () => void;
  end: () => void;
  updateScore: (delta: number) => void;
  increaseSpeed: (delta: number) => void;
  setPlayerX: (x: number) => void;
  addObstacle: (obstacle: Obstacle) => void;
  removeObstacle: (id: string) => void;
  updateObstacles: (delta: number, despawnDistance: number) => void;
  updateRoadOffset: (delta: number) => void;
  resetGame: () => void;
}

const LANE_WIDTH = 3;
const LANES = [-LANE_WIDTH, 0, LANE_WIDTH];
const OBSTACLE_COLORS = ["#ff4444", "#44ff44", "#4444ff", "#ffff44", "#ff44ff", "#44ffff"];

export const useRacing = create<RacingState>()(
  subscribeWithSelector((set, get) => ({
    phase: "ready",
    score: 0,
    speed: 20,
    baseSpeed: 20,
    maxSpeed: 60,
    speedIncreaseRate: 0.3,
    playerX: 0,
    obstacles: [],
    roadOffset: 0,
    
    start: () => {
      set((state) => {
        if (state.phase === "ready") {
          console.log("Game started - phase changing to playing");
          return { phase: "playing" };
        }
        return {};
      });
    },
    
    restart: () => {
      console.log("Game restarting");
      get().resetGame();
    },
    
    end: () => {
      set((state) => {
        if (state.phase === "playing") {
          console.log("Game ended - phase changing to ended");
          return { phase: "ended" };
        }
        return {};
      });
    },
    
    updateScore: (delta: number) => {
      set((state) => ({
        score: state.score + delta * state.speed * 0.1
      }));
    },
    
    increaseSpeed: (delta: number) => {
      set((state) => ({
        speed: Math.min(state.speed + state.speedIncreaseRate * delta, state.maxSpeed)
      }));
    },
    
    setPlayerX: (x: number) => {
      set({ playerX: x });
    },
    
    addObstacle: (obstacle: Obstacle) => {
      set((state) => ({
        obstacles: [...state.obstacles, obstacle]
      }));
    },
    
    removeObstacle: (id: string) => {
      set((state) => ({
        obstacles: state.obstacles.filter((o) => o.id !== id)
      }));
    },
    
    updateObstacles: (delta: number, despawnDistance: number) => {
      const { speed } = get();
      set((state) => ({
        obstacles: state.obstacles.map((o) => ({
          ...o,
          z: o.z + speed * delta
        })).filter((o) => o.z < despawnDistance)
      }));
    },
    
    updateRoadOffset: (delta: number) => {
      const { speed } = get();
      set((state) => ({
        roadOffset: (state.roadOffset + speed * delta) % 10
      }));
    },
    
    resetGame: () => {
      console.log("Resetting game state");
      set({
        phase: "ready",
        score: 0,
        speed: 20,
        playerX: 0,
        obstacles: [],
        roadOffset: 0
      });
    }
  }))
);

export { LANE_WIDTH, LANES, OBSTACLE_COLORS };
