import { useRacing, Difficulty } from "@/lib/stores/useRacing";
import { useAudio } from "@/lib/stores/useAudio";

export function StartScreen() {
  const phase = useRacing((state) => state.phase);
  const start = useRacing((state) => state.start);
  const highScore = useRacing((state) => state.highScore);
  const difficulty = useRacing((state) => state.difficulty);
  const setDifficulty = useRacing((state) => state.setDifficulty);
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

  const difficulties: Difficulty[] = ["easy", "medium", "hard"];

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-black z-20">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4 tracking-wider">
          ENDLESS RACER
        </h1>
        <p className="text-xl text-gray-300 mb-4">
          Dodge traffic and survive as long as you can!
        </p>
        
        {highScore > 0 && (
          <div className="mb-6 text-yellow-400 text-lg">
            High Score: {highScore}
          </div>
        )}
        
        <div className="mb-6">
          <p className="text-gray-400 text-sm mb-2">DIFFICULTY</p>
          <div className="flex gap-2 justify-center">
            {difficulties.map((d) => (
              <button
                key={d}
                onClick={() => { playHit(); setDifficulty(d); }}
                className={`px-4 py-2 rounded-lg font-bold transition-all ${
                  difficulty === d
                    ? "bg-blue-500 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {d.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
        
        <button
          onClick={handleStart}
          className="bg-green-500 hover:bg-green-600 text-white text-2xl font-bold px-12 py-4 rounded-lg transition-all transform hover:scale-105 shadow-lg mb-6"
        >
          START GAME
        </button>
        
        <div className="text-gray-400 text-sm space-y-1">
          <p>Use Arrow Keys or A/D to steer</p>
          <p>Collect power-ups for boosts!</p>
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
