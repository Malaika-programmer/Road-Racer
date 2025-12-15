export function Lighting() {
  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.4} />
      
      {/* Main directional light (sun) */}
      <directionalLight
        position={[10, 20, 10]}
        intensity={1}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={100}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />
      
      {/* Fill light from the opposite side */}
      <directionalLight
        position={[-5, 10, -10]}
        intensity={0.3}
      />
      
      {/* Hemisphere light for sky/ground color blend */}
      <hemisphereLight
        args={["#87ceeb", "#2d5a27", 0.4]}
      />
    </>
  );
}
