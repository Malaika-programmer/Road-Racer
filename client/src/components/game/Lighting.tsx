export function Lighting() {
  return (
    <>
      {/* Ambient light for base illumination */}
      <ambientLight intensity={0.5} color="#ffe4c4" />
      
      {/* Main directional light (sun) - warm afternoon light */}
      <directionalLight
        position={[15, 30, 10]}
        intensity={1.2}
        color="#fff5e6"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={150}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
      />
      
      {/* Secondary light for depth */}
      <directionalLight
        position={[-10, 15, -15]}
        intensity={0.4}
        color="#a0c4ff"
      />
      
      {/* Hemisphere light for sky/ground color blend */}
      <hemisphereLight
        args={["#87ceeb", "#3d6f38", 0.5]}
      />
      
      {/* Subtle rim light */}
      <pointLight
        position={[0, 10, 50]}
        intensity={0.3}
        color="#ffffff"
        distance={100}
      />
    </>
  );
}
