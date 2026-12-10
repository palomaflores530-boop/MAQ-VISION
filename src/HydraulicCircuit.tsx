import { useState } from 'react';
import { Activity, Droplets, Gauge, Pause, Play, RotateCcw, Thermometer } from 'lucide-react';

type NodeKey = 'tank' | 'pump' | 'valves' | 'boom' | 'arm' | 'bucket' | 'return';
const nodes: Record<NodeKey, { title: string; role: string; detail: string }> = {
  tank: { title: 'Depósito hidráulico', role: 'Almacenamiento y acondicionamiento', detail: 'Almacena el fluido y recibe el retorno del circuito. Revisar nivel, limpieza, respiradero y posibles signos de contaminación.' },
  pump: { title: 'Bomba hidráulica', role: 'Generación de caudal', detail: 'Transforma energía mecánica en energía hidráulica y suministra caudal al circuito. El caudal y la presión dependen de las condiciones de operación y control.' },
  valves: { title: 'Válvulas de control', role: 'Dirección y regulación', detail: 'Distribuyen el caudal hacia los actuadores según la orden de operación y regulan las condiciones del circuito.' },
  boom: { title: 'Cilindro de pluma', role: 'Movimiento lineal', detail: 'Convierte energía hidráulica en desplazamiento lineal para elevar o descender la pluma.' },
  arm: { title: 'Cilindro de brazo', role: 'Movimiento lineal', detail: 'Acciona el brazo mediante la presión diferencial aplicada al pistón.' },
  bucket: { title: 'Cilindro de cucharón', role: 'Movimiento lineal', detail: 'Acciona el cucharón para recoger, retener y descargar material.' },
  return: { title: 'Línea de retorno y filtración', role: 'Retorno del fluido', detail: 'Conduce el fluido de regreso al depósito. El filtrado ayuda a controlar partículas contaminantes.' }
};
const order: NodeKey[] = ['tank', 'pump', 'valves', 'boom', 'arm', 'bucket', 'return'];
export default function HydraulicCircuit() {
  const [selected, setSelected] = useState<NodeKey>('pump');
  const [running, setRunning] = useState(true);
  const [mode, setMode] = useState<'idle' | 'work' | 'return'>('work');
  const item = nodes[selected];
  return <div className="hydraulic-page">
    <div className="hydraulic-intro"><div><span className="eyebrow">MÓDULO DE APRENDIZAJE</span><h2>Circuito hidráulico conceptual</h2><p>Representación educativa simplificada del recorrido del fluido en una excavadora hidráulica genérica. Selecciona cada componente para conocer su función.</p></div><div className="circuit-status"><span className={running ? 'live-dot' : 'paused-dot'}/>{running ? 'SIMULACIÓN ACTIVA' : 'SIMULACIÓN PAUSADA'}</div></div>
    <div className="circuit-toolbar"><div className="mode-select"><label>CONDICIÓN DE OPERACIÓN</label><select value={mode} onChange={e=>setMode(e.target.value as any)}><option value="idle">Reposo</option><option value="work">Accionamiento de implementos</option><option value="return">Retorno de fluido</option></select></div><div className="circuit-actions"><button className="tool-btn" onClick={()=>setRunning(!running)}>{running?<Pause size={15}/>:<Play size={15}/>} {running?'Pausar flujo':'Iniciar flujo'}</button><button className="tool-btn" onClick={()=>{setSelected('pump');setMode('work');setRunning(true)}}><RotateCcw size={15}/> Reiniciar</button></div></div>
    <div className="circuit-layout">
      <section className="circuit-board">
        <div className="circuit-board-head"><b>ESQUEMA FUNCIONAL</b><span>FLUJO ILUSTRATIVO · NO A ESCALA</span></div>
        <svg className={'circuit-svg '+(running?'flow-on':'')} viewBox="0 0 900 430" role="img" aria-label="Diagrama conceptual del circuito hidráulico">
          <defs><marker id="arrow-blue" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#48c5f0"/></marker><marker id="arrow-return" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#e1b34a"/></marker></defs>
          <path className="pipe return-pipe" d="M105 310 V365 H800 V310" markerEnd="url(#arrow-return)"/>
          <path className="pipe pressure-pipe" d="M105 235 V125 H270" markerEnd="url(#arrow-blue)"/>
          <path className="pipe pressure-pipe" d="M360 125 H475" markerEnd="url(#arrow-blue)"/>
          <path className="pipe pressure-pipe branch" d="M535 125 V65 H660 V125" markerEnd="url(#arrow-blue)"/>
          <path className="pipe pressure-pipe branch" d="M535 125 V190 H660 V155" markerEnd="url(#arrow-blue)"/>
          <path className="pipe pressure-pipe branch" d="M535 125 V260 H660 V185" markerEnd="url(#arrow-blue)"/>
          <path className="pipe return-pipe" d="M710 125 H800 V310" markerEnd="url(#arrow-return)"/>
          <path className="pipe return-pipe" d="M710 155 H800"/>
          <path className="pipe return-pipe" d="M710 185 H800"/>
          <g className="flow-dots"><circle r="5"><animateMotion dur="2.8s" repeatCount="indefinite" path="M105 235 V125 H270 H475"/></circle><circle r="5"><animateMotion dur="3.6s" repeatCount="indefinite" path="M535 125 V65 H660"/></circle><circle r="5"><animateMotion dur="3.2s" repeatCount="indefinite" path="M535 125 V190 H660"/></circle></g>
          {([['tank',105,275,'DEPÓSITO'],['pump',315,125,'BOMBA'],['valves',505,125,'VÁLVULAS'],['boom',685,65,'PLUMA'],['arm',685,155,'BRAZO'],['bucket',685,260,'CUCHARÓN'],['return',800,275,'FILTRO / RETORNO']] as [NodeKey,number,number,string][]).map(([id,x,y,label])=><g key={id} className={'circuit-node '+(selected===id?'chosen':'')} onClick={()=>setSelected(id)} role="button" tabIndex={0} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSelected(id)}}}>
            <rect x={x-48} y={y-27} width="96" height="54" rx="8"/>
            <text x={x} y={y+4} textAnchor="middle">{id==='tank'?'▱':id==='pump'?'◉':id==='valves'?'⇄':id==='return'?'▤':'▣'}</text>
            <text className="node-label" x={x} y={y+43} textAnchor="middle">{label}</text>
          </g>)}
          <text className="line-label" x="180" y="105">LÍNEA DE PRESIÓN</text><text className="line-label return-label" x="430" y="390">RETORNO AL DEPÓSITO</text>
        </svg>
        <div className="circuit-legend"><span><i className="legend-pressure"/> Línea de presión (esquema)</span><span><i className="legend-return"/> Línea de retorno (esquema)</span><span>Selecciona un bloque para consultar su ficha</span></div>
      </section>
      <aside className="circuit-detail"><span className="eyebrow">COMPONENTE SELECCIONADO</span><span className="system-pill">SISTEMA HIDRÁULICO</span><h3>{item.title}</h3><b>{item.role}</b><p>{item.detail}</p><div className="circuit-tip"><Activity size={16}/><span>La animación representa el recorrido conceptual del fluido; no corresponde a una simulación física ni a una medición real.</span></div></aside>
    </div>
    <div className="circuit-metrics"><div><Droplets/><span><b>Fluido de trabajo</b><small>Aceite hidráulico</small></span></div><div><Gauge/><span><b>Variable de interés</b><small>Presión y caudal</small></span></div><div><Thermometer/><span><b>Condición térmica</b><small>Temperatura del aceite</small></span></div></div>
    <div className="circuit-sequence"><b>SECUENCIA GENERAL DEL CIRCUITO</b><div>{order.map((id,i)=><span key={id} className={selected===id?'sequence-active':''} onClick={()=>setSelected(id)}>{nodes[id].title}{i<order.length-1&&<i>→</i>}</span>)}</div></div>
  </div>;
}