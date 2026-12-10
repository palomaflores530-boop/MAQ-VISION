import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';

type Props = { selected: string; onSelect: (id: string) => void; exploded: boolean };

function Part({ id, position, scale, color, onSelect, rotation = [0, 0, 0], metalness = .28 }: any) {
  return (
    <mesh position={position} scale={scale} rotation={rotation as any} castShadow receiveShadow
      onClick={(event) => { event.stopPropagation(); onSelect(id); }}>
      <boxGeometry />
      <meshStandardMaterial color={color} roughness={.48} metalness={metalness} />
    </mesh>
  );
}
function CylinderPart({ id, position, rotation = [0, 0, 0], radius = .08, length = 1, color = '#9aa8b4', onSelect }: any) {
  return <mesh position={position} rotation={rotation as any} castShadow onClick={(e) => { e.stopPropagation(); onSelect(id); }}>
    <cylinderGeometry args={[radius, radius, length, 18]} />
    <meshStandardMaterial color={color} metalness={.72} roughness={.3} />
  </mesh>;
}
function Machine({ selected, onSelect, exploded }: Props) {
  const spread = exploded ? .42 : 0;
  return <group rotation={[0, .32, 0]} position={[-.2, 0, 0]}>
    {/* Tren de rodaje: conjunto de orugas, rodillos y ruedas */}
    {[-.68, .68].map((z, side) => <group key={side} position={[0, -.72, z]}>
      <Part id="track" position={[0, 0, 0]} scale={[3.35, .42, .48]} color="#263440" onSelect={onSelect} metalness={.55}/>
      {Array.from({ length: 9 }, (_, i) => <CylinderPart key={i} id="rollers" position={[-1.28 + i * .32, -.02, 0]} rotation={[Math.PI / 2, 0, 0]} radius={.145} length={.5} onSelect={onSelect}/>)}
      <CylinderPart id="sprocket" position={[1.38, 0, 0]} rotation={[Math.PI / 2, 0, 0]} radius={.245} length={.53} color="#657582" onSelect={onSelect}/>
      <CylinderPart id="idler" position={[-1.4, 0, 0]} rotation={[Math.PI / 2, 0, 0]} radius={.22} length={.53} color="#657582" onSelect={onSelect}/>
    </group>)}
    <Part id="frame" position={[0, -.28, 0]} scale={[2.65, .38, 1.15]} color="#d9a51e" onSelect={onSelect}/>
    <Part id="swing" position={[.05, .03, 0]} scale={[1.35, .2, 1.08]} color="#566572" onSelect={onSelect}/>
    {/* Superestructura y contrapeso */}
    <Part id="engine" position={[-.78, .28, 0]} scale={[1.15, .7, .92]} color="#e3ad25" onSelect={onSelect}/>
    <Part id="tank" position={[-.35, .72, .49]} scale={[.62, .62, .28]} color="#c18d17" onSelect={onSelect}/>
    <Part id="frame" position={[-1.28, .2, 0]} scale={[.55, .55, 1.02]} color="#b98416" onSelect={onSelect}/>
    {/* Cabina con cristales oscuros */}
    <Part id="cab" position={[.48, .83, -.37]} scale={[.78, 1.05, .72]} color="#253746" onSelect={onSelect}/>
    <Part id="cab" position={[.48, 1.08, -.37]} scale={[.7, .57, .66]} color="#6f8998" onSelect={onSelect}/>
    <Part id="cab" position={[.48, .49, -.37]} scale={[.82, .13, .76]} color="#d9a51e" onSelect={onSelect}/>
    {/* Pluma, brazo y cucharón; proporciones genéricas basadas en la referencia visual */}
    <Part id="boom" position={[1.02, 1.35 + spread, 0]} scale={[1.9, .3, .34]} color="#e8b52c" rotation={[0, 0, -.38]} onSelect={onSelect}/>
    <Part id="arm" position={[2.05, .93 + spread, 0]} scale={[1.42, .23, .28]} color="#dda91f" rotation={[0, 0, .48]} onSelect={onSelect}/>
    <Part id="bucket" position={[2.92, .43 + spread, 0]} scale={[.55, .52, .58]} color="#657582" rotation={[0, 0, -.32]} onSelect={onSelect}/>
    {/* Vástagos y cuerpos de cilindros hidráulicos visibles */}
    <CylinderPart id="cylinders" position={[1.18, 1.02 + spread, .25]} rotation={[0, 0, -.38]} radius={.105} length={1.12} color="#596b78" onSelect={onSelect}/>
    <CylinderPart id="cylinders" position={[1.55, 1.28 + spread, .27]} rotation={[0, 0, -.38]} radius={.045} length={.9} color="#d8e0e5" onSelect={onSelect}/>
    <CylinderPart id="cylinders" position={[2.12, .88 + spread, .22]} rotation={[0, 0, .48]} radius={.085} length={.82} color="#596b78" onSelect={onSelect}/>
    <CylinderPart id="cylinders" position={[2.28, .76 + spread, .24]} rotation={[0, 0, .48]} radius={.04} length={.72} color="#d8e0e5" onSelect={onSelect}/>
    {/* Componentes hidráulicos destacados en modo de exploración interna */}
    {exploded && <group position={[-.55, 1.02, .78]}>
      <Part id="pump" position={[0, 0, 0]} scale={[.48, .38, .42]} color="#27a8d8" onSelect={onSelect}/>
      <Part id="valves" position={[.62, -.02, 0]} scale={[.52, .34, .4]} color="#3988bd" onSelect={onSelect}/>
      <Part id="cylinders" position={[1.18, .38, 0]} scale={[.16, .95, .16]} color="#dce5ec" onSelect={onSelect}/>
      <Part id="lines" position={[.38, .58, .32]} scale={[1.05, .055, .055]} color="#df6652" onSelect={onSelect}/>
      <Part id="tank" position={[-.5, -.48, 0]} scale={[.5, .42, .4]} color="#c18d17" onSelect={onSelect}/>
    </group>}
  </group>;
}
export default function ExcavatorScene(props: Props) {
  return <div className="scene">
    <Canvas shadows camera={{ position: [5.4, 3.6, 6.2], fov: 40 }}>
      <color attach="background" args={['#0b1623']} />
      <ambientLight intensity={1.15}/>
      <directionalLight position={[5, 8, 5]} intensity={2.2} castShadow/>
      <Suspense fallback={null}>
        <Machine {...props}/>
        <Environment preset="city"/>
        <ContactShadows position={[0, -1.02, 0]} opacity={.4} scale={10} blur={2.2}/>
      </Suspense>
      <OrbitControls makeDefault minDistance={3.5} maxDistance={12} maxPolarAngle={Math.PI * .49}/>
    </Canvas>
    <div className="scene-hint">ARRASTRA PARA ROTAR · RUEDA PARA ZOOM</div>
    <div className="scene-tag">EXCAVADORA HIDRÁULICA GENÉRICA · MODELO EDUCATIVO</div>
  </div>;
}