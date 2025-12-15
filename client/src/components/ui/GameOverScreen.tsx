import { useRacing } from "@/lib/stores/useRacing";
import { useAudio } from "@/lib/stores/useAudio";

export function GameOverScreen() {
  const phase = useRacing((state) => state.phase);
  const score = useRacing((state) => state.score);
  const highScore = useRacing((state) => state.highScore);
  const restart = useRacing((state) => state.restart);
  const { playHit, backgroundMusic } = useAudio();

  if (phase !== "ended") return null;

  const isNewHighScore = Math.floor(score) >= highScore && score > 0;

  const handleRestart = () => {
    console.log("Restart button clicked");
    playHit();
    
    if (backgroundMusic) {
      backgroundMusic.pause();
      backgroundMusic.currentTime = 0;
    }
    
    restart();
    console.log("Game restarted! restart() called");
  };

  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-black/80 z-20">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-red-500 mb-4">
          GAME OVER
        </h1>
        
        {isNewHighScore && (
          <div className="text-2xl font-bold text-yellow-400 mb-4 animate-pulse">
            NEW HIGH SCORE!
          </div>
        )}
        
        <div className="bg-gray-800 rounded-lg p-6 mb-4">
          <p className="text-gray-400 text-sm mb-2">FINAL SCORE</p>
          <p className="text-5xl font-bold text-white">{Math.floor(score)}</p>
        </div>
        
        <div className="bg-gray-800 rounded-lg p-4 mb-8">
          <p className="text-gray-400 text-sm mb-1">HIGH SCORE</p>
          <p className="text-2xl font-bold text-yellow-400">{highScore}</p>
        </div>
        
        <button
          onClick={handleRestart}
          className="bg-blue-500 hover:bg-blue-600 text-white text-xl font-bold px-10 py-3 rounded-lg transition-all transform hover:scale-105 shadow-lg"
        >
          PLAY AGAIN
        </button>
      </div>
    </div>
  );
}
