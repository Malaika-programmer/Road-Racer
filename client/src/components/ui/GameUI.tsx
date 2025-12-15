import { useRacing } from "@/lib/stores/useRacing";

export function GameUI() {
  const phase = useRacing((state) => state.phase);
  const score = useRacing((state) => state.score);
  const speed = useRacing((state) => state.speed);

  if (phase !== "playing") return null;

  return (
    <div className="fixed top-0 left-0 right-0 p-4 pointer-events-none z-10">
      <div className="flex justify-between items-start max-w-4xl mx-auto">
        {/* Score */}
        <div className="bg-black/70 text-white px-4 py-2 rounded-lg">
          <div className="text-sm text-gray-300">SCORE</div>
          <div className="text-2xl font-bold">{Math.floor(score)}</div>
        </div>
        
        {/* Speed */}
        <div className="bg-black/70 text-white px-4 py-2 rounded-lg">
          <div className="text-sm text-gray-300">SPEED</div>
          <div className="text-2xl font-bold">{Math.floor(speed)} km/h</div>
        </div>
      </div>
      
      {/* Controls hint */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-lg text-sm">
        Use Arrow Keys or A/D to steer
      </div>
    </div>
  );
}
