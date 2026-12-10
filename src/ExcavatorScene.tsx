import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, RoundedBox } from '@react-three/drei';
import { Suspense } from 'react';
import { Quaternion, Vector3 } from 'three';

type Props = { selected: string; onSelect: (id: string) => void; exploded: boolean };

function Block({ id, position, scale, color, onSelect, rotation = [0, 0, 0], metalness = .28 }: any) {
  return <mesh position={position} scale={scale} rotation={rotation as any} castShadow receiveShadow
    onClick={e => { e.stopPropagation(); onSelect(id); }}>
    <RoundedBox args={[1,1,1]} radius={.09} smoothness={4}><meshStandardMaterial color={color} roughness={.42} metalness={metalness}/></RoundedBox>
  </mesh>;
}
function Rod({ id, a, b, radius = .07, color = '#aebbc5', onSelect }: any) {
  const start = new Vector3(a[0], a[1], a[2]), end = new Vector3(b[0], b[1], b[2]);
  const direction = end.clone().sub(start);
  const midpoint = start.clone().add(end).multiplyScalar(.5);
  return <mesh position={midpoint} quaternion={new Quaternion().setFromUnitVectors(new Vector3(0,1,0), direction.clone().normalize())}
    castShadow onClick={e=>{e.stopPropagation();onSelect(id);}}>
    <cylinderGeometry args={[radius,radius,direction.length(),16]}/>
    <meshStandardMaterial color={color} metalness={.72} roughness={.28}/>
  </mesh>;
}
function Machine({ selected, onSelect, exploded }: Props) {
  return <group rotation={[0, .28, 0]} position={[-.35, 0, 0]}>
    {/* Tren de rodaje: dos cadenas con rodillos, ruedas guía y motrices */}
    {[-.62, .62].map((z,side)=><group key={side} position={[0,-.78,z]}>
      <Block id="track" position={[0,0,0]} scale={[3.45,.43,.48]} color="#263440" onSelect={onSelect} metalness={.55}/>
      {Array.from({length:8},(_,i)=><mesh key={i} position={[-1.12+i*.32,0,z*0]} rotation={[Math.PI/2,0,0]} castShadow onClick={e=>{e.stopPropagation();onSelect('rollers')}}>
        <cylinderGeometry args={[.15,.15,.5,20]}/><meshStandardMaterial color="#7f8d98" metalness={.68}/>
      </mesh>)}
      <mesh position={[-1.48,0,0]} rotation={[Math.PI/2,0,0]} onClick={e=>{e.stopPropagation();onSelect('idler')}}><cylinderGeometry args={[.23,.23,.52,24]}/><meshStandardMaterial color="#98a5ae" metalness={.65}/></mesh>
      <mesh position={[1.48,0,0]} rotation={[Math.PI/2,0,0]} onClick={e=>{e.stopPropagation();onSelect('sprocket')}}><cylinderGeometry args={[.25,.25,.54,24]}/><meshStandardMaterial color="#98a5ae" metalness={.65}/></mesh>
    </group>)}
    {/* Bastidor y plataforma giratoria */}
    <Block id="frame" position={[0,-.35,0]} scale={[2.8,.34,1.02]} color="#b98b1c" onSelect={onSelect}/>
    <Block id="swing" position={[-.05,-.05,0]} scale={[1.75,.22,1.08]} color="#596977" onSelect={onSelect}/>
    {/* Contrapeso y compartimiento posterior: asentados sobre la plataforma */}
    <Block id="engine" position={[-1.03,.34,0]} scale={[1.05,.72,.92]} color="#dba51f" onSelect={onSelect}/>
    <Block id="frame" position={[-1.62,.25,0]} scale={[.42,.55,.94]} color="#b78318" onSelect={onSelect}/>
    <Block id="tank" position={[-.55,.77,.42]} scale={[.58,.46,.3]} color="#c18e1a" onSelect={onSelect}/>
    {/* Cabina con ventanas y techo, apoyada en la superestructura */}
    <Block id="cab" position={[.05,.66,-.35]} scale={[.78,.88,.7]} color="#263b4b" onSelect={onSelect}/>
    <Block id="cab" position={[.05,1.12,-.35]} scale={[.84,.13,.76]} color="#e3ad25" onSelect={onSelect}/>
    <Block id="cab" position={[.05,.67,-.715]} scale={[.66,.65,.035]} color="#648397" onSelect={onSelect}/>
    <Block id="cab" position={[.05,.67,.015]} scale={[.66,.65,.035]} color="#648397" onSelect={onSelect}/>
    {/* Implemento frontal continuo: pivote, pluma, brazo y cucharón */}
    <mesh position={[.72,.78,0]} onClick={e=>{e.stopPropagation();onSelect('boom')}}><sphereGeometry args={[.19,20,20]}/><meshStandardMaterial color="#8c6b20" metalness={.55}/></mesh>
    <Block id="boom" position={[1.25,1.22,0]} scale={[1.38,.31,.36]} rotation={[0,0,.55]} color="#e8b42b" onSelect={onSelect}/>
    <mesh position={[1.83,1.61,0]} onClick={e=>{e.stopPropagation();onSelect('arm')}}><sphereGeometry args={[.14,18,18]}/><meshStandardMaterial color="#8c6b20" metalness={.55}/></mesh>
    <Block id="arm" position={[2.28,1.12,0]} scale={[1.18,.24,.29]} rotation={[0,0,-.78]} color="#dda51f" onSelect={onSelect}/>
    <mesh position={[2.69,.72,0]} onClick={e=>{e.stopPropagation();onSelect('bucket')}}><sphereGeometry args={[.12,18,18]}/><meshStandardMaterial color="#657582" metalness={.55}/></mesh>
    {/* Cucharón con labio y laterales simplificados */}
    <Block id="bucket" position={[2.91,.43,0]} scale={[.48,.35,.55]} rotation={[0,0,-.35]} color="#687985" onSelect={onSelect}/>
    <Block id="bucket" position={[3.08,.28,0]} scale={[.32,.08,.58]} rotation={[0,0,-.65]} color="#9aa6ae" onSelect={onSelect}/>
    {/* Cilindros hidráulicos: cuerpo y vástago conectan base, pluma y brazo */}
    <Rod id="cylinders" a={[.82,.78,.24]} b={[1.48,1.42,.24]} radius={.095} color="#566b79" onSelect={onSelect}/>
    <Rod id="cylinders" a={[1.48,1.42,.24]} b={[1.75,1.58,.24]} radius={.043} color="#e0e6e9" onSelect={onSelect}/>
    <Rod id="cylinders" a={[1.45,1.28,.29]} b={[2.23,1.12,.29]} radius={.075} color="#566b79" onSelect={onSelect}/>
    <Rod id="cylinders" a={[2.23,1.12,.29]} b={[2.59,.77,.29]} radius={.04} color="#e0e6e9" onSelect={onSelect}/>
    <Rod id="cylinders" a={[2.32,.99,.3]} b={[2.76,.57,.3]} radius={.06} color="#566b79" onSelect={onSelect}/>
    {/* Componentes hidráulicos y motor visibles en la vista normal; geometría conceptual simplificada */}
    <Block id="pump" position={[-.68,.88,.62]} scale={[.42,.32,.34]} color="#287fa8" onSelect={onSelect}/>
    <mesh position={[-.68,1.08,.62]} rotation={[0,0,Math.PI/2]} onClick={e=>{e.stopPropagation();onSelect('pump')}}><cylinderGeometry args={[.105,.105,.48,24]}/><meshStandardMaterial color="#aebbc5" metalness={.72}/></mesh>
    <Block id="valves" position={[-.02,.86,.63]} scale={[.55,.3,.34]} color="#3988bd" onSelect={onSelect}/>
    <Block id="engine" position={[-1.04,.37,.5]} scale={[.58,.42,.3]} color="#b77d19" onSelect={onSelect}/>
    <mesh position={[-1.12,.64,.45]} onClick={e=>{e.stopPropagation();onSelect('engine')}}><cylinderGeometry args={[.075,.075,.5,18]}/><meshStandardMaterial color="#596b78" metalness={.6}/></mesh>
    <Rod id="lines" a={[-.48,.94,.67]} b={[-.22,.94,.67]} radius={.035} color="#df6652" onSelect={onSelect}/>
    <Rod id="lines" a={[.25,.96,.67]} b={[.78,1.12,.35]} radius={.03} color="#df6652" onSelect={onSelect}/>
    {exploded&&<group>
      <Rod id="lines" a={[-.48,1.04,.74]} b={[.55,1.04,.74]} radius={.035} color="#df6652" onSelect={onSelect}/>
      <Rod id="lines" a={[.55,1.04,.74]} b={[1.1,1.38,.55]} radius={.03} color="#df6652" onSelect={onSelect}/>
    </group>}
  </group>;
}
export default function ExcavatorScene(props: Props) {
  return <div className="scene">
    <Canvas shadows camera={{position:[5.4,3.4,6.4],fov:39}}>
      <color attach="background" args={['#0b1623']}/>
      <ambientLight intensity={1.25}/>
      <directionalLight position={[5,8,5]} intensity={2.15} castShadow/>
      <Suspense fallback={null}>
        <Machine {...props}/>
        <Environment preset="city"/>
        <ContactShadows position={[0,-1.02,0]} opacity={.4} scale={10} blur={2.2}/>
      </Suspense>
      <OrbitControls makeDefault minDistance={3.5} maxDistance={12} maxPolarAngle={Math.PI*.49}/>
    </Canvas>
    <div className="scene-hint">ARRASTRA PARA ROTAR · RUEDA PARA ZOOM</div>
    <div className="scene-tag">EXCAVADORA HIDRÁULICA GENÉRICA · MODELO EDUCATIVO</div>
  </div>;
}