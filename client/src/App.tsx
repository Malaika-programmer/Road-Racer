import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useState } from "react";
import { KeyboardControls } from "@react-three/drei";
import "@fontsource/inter";

import { PlayerCar } from "./components/game/PlayerCar";
import { Road } from "./components/game/Road";
import { ObstacleCars } from "./components/game/ObstacleCars";
import { PowerUps } from "./components/game/PowerUps";
import { GameCamera } from "./components/game/GameCamera";
import { Lighting } from "./components/game/Lighting";
import { Sky } from "./components/game/Sky";
import { GameLoop } from "./components/game/GameLoop";
import { SoundManager } from "./components/game/SoundManager";
import { GameUI } from "./components/ui/GameUI";
import { StartScreen } from "./components/ui/StartScreen";
import { GameOverScreen } from "./components/ui/GameOverScreen";
import { useRacing } from "./lib/stores/useRacing";

enum Controls {
  left = "left",
  right = "right",
}

const keyMap = [
  { name: Controls.left, keys: ["ArrowLeft", "KeyA"] },
  { name: Controls.right, keys: ["ArrowRight", "KeyD"] },
];

function App() {
  const loadHighScore = useRacing((state) => state.loadHighScore);
  const [showCanvas, setShowCanvas] = useState(false);

  useEffect(() => {
    loadHighScore();
    setShowCanvas(true);
    console.log("Racing game initialized");
  }, [loadHighScore]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative", overflow: "hidden" }}>
      <SoundManager />
      
      <StartScreen />
      <GameOverScreen />
      <GameUI />
      
      {showCanvas && (
        <KeyboardControls map={keyMap}>
          <Canvas
            shadows
            camera={{
              position: [0, 5, 12],
              fov: 60,
              near: 0.1,
              far: 500,
            }}
            gl={{
              antialias: true,
              powerPreference: "default",
            }}
          >
            <color attach="background" args={["#87ceeb"]} />
            
            <Lighting />
            
            <Suspense fallback={null}>
              <Sky />
              <Road />
              <PlayerCar />
              <ObstacleCars />
              <PowerUps />
              <GameCamera />
              <GameLoop />
            </Suspense>
          </Canvas>
        </KeyboardControls>
      )}
    </div>
  );
}

export default App;
