import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";
import { getLocalStorage, setLocalStorage } from "@/lib/utils";

export type GamePhase = "ready" | "playing" | "ended";
export type Difficulty = "easy" | "medium" | "hard";

interface Obstacle {
  id: string;
  x: number;
  z: number;
  lane: number;
  color: string;
  type: "car" | "truck" | "motorcycle";
}

interface PowerUp {
  id: string;
  x: number;
  z: number;
  type: "speed" | "shield";
}

interface RacingState {
  phase: GamePhase;
  difficulty: Difficulty;
  score: number;
  highScore: number;
  speed: number;
  baseSpeed: number;
  maxSpeed: number;
  speedIncreaseRate: number;
  playerX: number;
  obstacles: Obstacle[];
  powerUps: PowerUp[];
  roadOffset: number;
  hasShield: boolean;
  shieldEndTime: number;
  speedBoostEndTime: number;
  
  start: () => void;
  restart: () => void;
  end: () => void;
  setDifficulty: (d: Difficulty) => void;
  updateScore: (delta: number) => void;
  increaseSpeed: (delta: number) => void;
  setPlayerX: (x: number) => void;
  addObstacle: (obstacle: Obstacle) => void;
  removeObstacle: (id: string) => void;
  updateObstacles: (delta: number, despawnDistance: number) => void;
  addPowerUp: (powerUp: PowerUp) => void;
  removePowerUp: (id: string) => void;
  updatePowerUps: (delta: number, despawnDistance: number) => void;
  activatePowerUp: (type: "speed" | "shield") => void;
  updateRoadOffset: (delta: number) => void;
  resetGame: () => void;
  loadHighScore: () => void;
  saveHighScore: () => void;
}

const LANE_WIDTH = 3;
const LANES = [-LANE_WIDTH, 0, LANE_WIDTH];
const OBSTACLE_COLORS = ["#ff4444", "#44ff44", "#4444ff", "#ffff44", "#ff44ff", "#44ffff"];
const OBSTACLE_TYPES: Array<"car" | "truck" | "motorcycle"> = ["car", "car", "car", "truck", "motorcycle"];

const DIFFICULTY_SETTINGS = {
  easy: { baseSpeed: 15, maxSpeed: 40, spawnRate: 2.0 },
  medium: { baseSpeed: 20, maxSpeed: 55, spawnRate: 1.5 },
  hard: { baseSpeed: 28, maxSpeed: 70, spawnRate: 1.0 }
};

export const useRacing = create<RacingState>()(
  subscribeWithSelector((set, get) => ({
    phase: "ready",
    difficulty: "medium",
    score: 0,
    highScore: getLocalStorage("endlessRacerHighScore") || 0,
    speed: 20,
    baseSpeed: 20,
    maxSpeed: 55,
    speedIncreaseRate: 0.3,
    playerX: 0,
    obstacles: [],
    powerUps: [],
    roadOffset: 0,
    hasShield: false,
    shieldEndTime: 0,
    speedBoostEndTime: 0,
    
    start: () => {
      set((state) => {
        if (state.phase === "ready") {
          const settings = DIFFICULTY_SETTINGS[state.difficulty];
          console.log("Game started - phase changing to playing");
          return { 
            phase: "playing",
            speed: settings.baseSpeed,
            baseSpeed: settings.baseSpeed,
            maxSpeed: settings.maxSpeed
          };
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
          if (state.score > state.highScore) {
            setLocalStorage("endlessRacerHighScore", Math.floor(state.score));
            return { phase: "ended", highScore: Math.floor(state.score) };
          }
          return { phase: "ended" };
        }
        return {};
      });
    },
    
    setDifficulty: (difficulty: Difficulty) => {
      set({ difficulty });
    },
    
    updateScore: (delta: number) => {
      set((state) => ({
        score: state.score + delta * state.speed * 0.1
      }));
    },
    
    increaseSpeed: (delta: number) => {
      set((state) => {
        const boostActive = Date.now() < state.speedBoostEndTime;
        const boost = boostActive ? 10 : 0;
        return {
          speed: Math.min(state.speed + state.speedIncreaseRate * delta, state.maxSpeed + boost)
        };
      });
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
    
    addPowerUp: (powerUp: PowerUp) => {
      set((state) => ({
        powerUps: [...state.powerUps, powerUp]
      }));
    },
    
    removePowerUp: (id: string) => {
      set((state) => ({
        powerUps: state.powerUps.filter((p) => p.id !== id)
      }));
    },
    
    updatePowerUps: (delta: number, despawnDistance: number) => {
      const { speed } = get();
      set((state) => ({
        powerUps: state.powerUps.map((p) => ({
          ...p,
          z: p.z + speed * delta
        })).filter((p) => p.z < despawnDistance)
      }));
    },
    
    activatePowerUp: (type: "speed" | "shield") => {
      const now = Date.now();
      if (type === "shield") {
        set({ hasShield: true, shieldEndTime: now + 5000 });
      } else if (type === "speed") {
        set({ speedBoostEndTime: now + 4000 });
      }
    },
    
    updateRoadOffset: (delta: number) => {
      const { speed } = get();
      set((state) => ({
        roadOffset: (state.roadOffset + speed * delta) % 10
      }));
    },
    
    resetGame: () => {
      const { difficulty } = get();
      const settings = DIFFICULTY_SETTINGS[difficulty];
      console.log("Resetting game state");
      set({
        phase: "ready",
        score: 0,
        speed: settings.baseSpeed,
        baseSpeed: settings.baseSpeed,
        maxSpeed: settings.maxSpeed,
        playerX: 0,
        obstacles: [],
        powerUps: [],
        roadOffset: 0,
        hasShield: false,
        shieldEndTime: 0,
        speedBoostEndTime: 0
      });
    },
    
    loadHighScore: () => {
      const highScore = getLocalStorage("endlessRacerHighScore") || 0;
      set({ highScore });
    },
    
    saveHighScore: () => {
      const { score, highScore } = get();
      if (score > highScore) {
        setLocalStorage("endlessRacerHighScore", Math.floor(score));
        set({ highScore: Math.floor(score) });
      }
    }
  }))
);

export { LANE_WIDTH, LANES, OBSTACLE_COLORS, OBSTACLE_TYPES, DIFFICULTY_SETTINGS };
