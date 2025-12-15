import { useRacing } from "@/lib/stores/useRacing";
import { useAudio } from "@/lib/stores/useAudio";

export function StartScreen() {
  const phase = useRacing((state) => state.phase);
  const start = useRacing((state) => state.start);
  const { playHit, isMuted, toggleMute, backgroundMusic } = useAudio();

  if (phase !== "ready") return null;

  const handleStart = () => {
    console.log("Start button clicked, current phase:", phase);
    playHit();
    
    if (backgroundMusic && !isMuted) {
      backgroundMusic.currentTime = 0;
      backgroundMusic.play().catch((e) => console.log("Background music play prevented:", e));
    }
    
    start();
    console.log("Game started! start() called");
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-black z-20">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4 tracking-wider">
          ENDLESS RACER
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Dodge traffic and survive as long as you can!
        </p>
        
        <button
          onClick={handleStart}
          className="bg-green-500 hover:bg-green-600 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg mb-6"
        >
          START GAME
        </button>
        
        <div className="text-gray-400 text-sm space-y-1">
          <p>Use Arrow Keys or A/D to steer</p>
          <p>Avoid other cars to survive!</p>
        </div>
        
        <button
          onClick={toggleMute}
          className="mt-6 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded transition-colors"
        >
          Sound: {isMuted ? "OFF" : "ON"}
        </button>
      </div>
    </div>
  );
}
