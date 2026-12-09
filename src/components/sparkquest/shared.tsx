import { useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Award, Bot, Download, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SpeakButton } from '@/components/learn/SpeakButton';
import { HelperAvatar } from '@/components/brand/Helper';
import { HelperChat } from '@/components/brand/HelperChat';
import { useOutfit } from '@/lib/helper';
import { useProgress } from '@/lib/progress';
import { ADVENTURES, DIFFICULTIES, phrase as p, type AdventureId, type AdventureSave } from '@/lib/sparkquest';
import type { L } from '@/content/types';

export function useAdventure(id: AdventureId) {
  const { adventures, saveAdventure } = useProgress();
  const saved: AdventureSave = adventures[id] ?? { difficulty: 'beginner', stage: 0, completed: false, updatedAt: '', data: {} };
  const update = (data: Record<string, unknown>, patch: Partial<AdventureSave> = {}) => saveAdventure(id, { ...patch, data: { ...saved.data, ...data } });
  return { saved, update };
}
export function AdventureArt({ id, className = '' }: { id: AdventureId; className?: string }) {
  return <svg viewBox="0 0 600 300" role="img" aria-label={ADVENTURES.find(a=>a.id===id)?.title.en} className={`sq-art ${className}`}>
    <rect width="600" height="300" className={id==='time' || id==='inventor' ? 'sq-fill-space' : 'sq-fill-sky'} />
    {id==='entrepreneur' && <>
      <circle cx="485" cy="55" r="30" className="sq-fill-gold"/><path d="M0 210 Q160 165 310 205 T600 190 V300 H0Z" className="sq-fill-leaf"/>
      <rect x="142" y="125" width="310" height="145" rx="6" className="sq-fill-paper"/>
      <path d="M128 140 L155 95 H437 L466 140Z" className="sq-fill-teal"/>
      {[0,1,2,3,4,5].map(i=><path key={i} d={`M${155+i*47} 95 h23 l12 45 h-35Z`} className="sq-fill-gold"/>)}
      <rect x="160" y="160" width="110" height="75" rx="4" className="sq-fill-ink"/><rect x="293" y="161" width="141" height="91" rx="4" className="sq-fill-sky"/>
      <rect x="210" y="57" width="180" height="40" rx="6" className="sq-fill-paper"/><text x="300" y="84" textAnchor="middle" className="sq-svg-title">SPARK MARKET</text>
      <text x="214" y="215" textAnchor="middle" fontSize="40">🧁</text><text x="323" y="214" fontSize="38">🌿</text><text x="380" y="213" fontSize="38">🎨</text>
      <path d="M85 245 V137" className="sq-stroke-ink" strokeWidth="9"/><circle cx="85" cy="127" r="39" className="sq-fill-leaf"/><circle cx="510" cy="207" r="18" className="sq-fill-gold"/><text x="510" y="214" textAnchor="middle" className="sq-svg-title">★</text>
    </>}
    {id==='island' && <>
      <path d="M0 166 Q130 148 220 180 T600 160 V300 H0Z" className="sq-fill-ocean"/>
      <path d="M55 245 Q60 185 152 175 L215 110 L270 166 L350 90 L410 180 Q520 172 545 245Z" className="sq-fill-leaf"/>
      <path d="M192 184 Q255 195 272 233 Q350 261 470 230 L491 257 H104Z" className="sq-fill-sand"/>
      <path d="M354 109 L366 186 L329 218" className="sq-stroke-paper" strokeWidth="12" fill="none"/>
      <path d="M178 212 Q252 157 305 207 T451 222" className="sq-stroke-gold" strokeWidth="4" strokeDasharray="8 8" fill="none"/>
      <text x="102" y="175" fontSize="62">🌴</text><text x="397" y="176" fontSize="50">🌴</text><text x="254" y="136" fontSize="35">🦜</text><text x="425" y="240" fontSize="38">💎</text><circle cx="514" cy="58" r="26" className="sq-fill-gold"/>
    </>}
    {id==='inventor' && <>
      {[90,170,250,330,410,490].map(x=><path key={x} d={`M${x} 0 V300`} className="sq-stroke-violet" strokeWidth="1"/>)}
      <rect x="88" y="215" width="430" height="20" rx="5" className="sq-fill-teal"/><path d="M110 235 V290 M496 235 V290" className="sq-stroke-paper" strokeWidth="8"/>
      <path d="M172 111 h44 v50 l28 51 h-100 l28-51Z" className="sq-fill-paper"/><path d="M156 185 h75 l13 27 h-100Z" className="sq-fill-teal"/>
      <circle cx="340" cy="150" r="58" className="sq-fill-violet"/><path d="M292 175 L340 116 L388 175Z" className="sq-stroke-gold" fill="none" strokeWidth="8"/>
      <rect x="415" y="130" width="65" height="84" rx="10" className="sq-fill-paper"/><circle cx="437" cy="160" r="6" className="sq-fill-ink"/><circle cx="460" cy="160" r="6" className="sq-fill-ink"/><path d="M432 190 Q449 202 465 190" className="sq-stroke-teal" fill="none" strokeWidth="4"/>
      <text x="105" y="89" fontSize="38">⚙️</text><text x="422" y="87" fontSize="40">💡</text>
    </>}
    {id==='world' && <>
      <path d="M0 180 Q150 65 300 170 T600 140 V300 H0Z" className="sq-fill-leaf"/><path d="M0 254 L600 224" className="sq-stroke-paper" strokeWidth="24"/>
      {[80,250,415].map((x,i)=><g key={x}><rect x={x} y={142-i*10} width="80" height="79" className="sq-fill-paper"/><path d={`M${x-10} ${142-i*10} l50-40 50 40Z`} className={i===1?'sq-fill-teal':'sq-fill-gold'}/><rect x={x+32} y={178-i*10} width="22" height="43" className="sq-fill-ink"/><rect x={x+9} y={158-i*10} width="15" height="16" className="sq-fill-ocean"/></g>)}
      <circle cx="205" cy="155" r="28" className="sq-fill-teal"/><path d="M205 174 V224" className="sq-stroke-ink" strokeWidth="7"/><text x="514" y="227" fontSize="46">🌻</text><text x="329" y="285" fontSize="40">🥕</text><circle cx="509" cy="57" r="26" className="sq-fill-gold"/>
    </>}
    {id==='time' && <>
      {[60,130,210,390,470,550].map((x,i)=><circle key={x} cx={x} cy={40+i*27%160} r="2" className="sq-fill-gold"/>)}
      <path d="M206 270 V125 a94 94 0 0 1 188 0 V270" className="sq-stroke-gold" strokeWidth="17" fill="none"/><path d="M223 270 V128 a77 77 0 0 1 154 0 V270Z" className="sq-fill-violet"/>
      <path d="M240 252 L265 175 L306 240 L335 154 L365 250Z" className="sq-fill-teal"/><text x="256" y="145" fontSize="65">⏳</text><text x="73" y="214" fontSize="55">🏛️</text><text x="439" y="214" fontSize="55">🚀</text><path d="M110 272 H490" className="sq-stroke-violet" strokeWidth="8"/>
    </>}
  </svg>;
}
export function AdventureShell({ id, children, hint }: { id: AdventureId; children: ReactNode; hint: L }) {
  const { t, grade, hydrated } = useProgress(); const { saved, update } = useAdventure(id); const [outfit] = useOutfit();
  const [mentor, setMentor] = useState(false); const [sound, setSound] = useState(false);
  const a = ADVENTURES.find(x=>x.id===id);
  if (!a) return null;
  return <div className="sparkquest min-h-screen"><div className="mx-auto max-w-6xl px-4 py-6 sm:py-10">
    <div className="flex flex-wrap items-center justify-between gap-3"><Button asChild variant="ghost"><Link to="/sparkquest"><ArrowLeft/>{t(p('All adventures','Todas las aventuras'))}</Link></Button><div className="flex items-center gap-2"><span className="text-xs text-secondary">{t(p('Saved on this device','Guardado en este dispositivo'))}</span><Button variant="outline" size="icon" title={t(p('Toggle sound effects','Activar sonidos'))} aria-label={t(p('Toggle sound effects','Activar sonidos'))} aria-pressed={sound} onClick={()=>{setSound(!sound); if(!sound) { const AudioCtx = window.AudioContext; if(AudioCtx){const c=new AudioCtx();const o=c.createOscillator();const g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=520;g.gain.value=.035;o.start();o.stop(c.currentTime+.12);o.onended=()=>{void c.close();};}}}}>{sound?<Volume2/>:<VolumeX/>}</Button></div></div>
    <h1 className="mt-5 text-3xl font-bold sm:text-4xl">{a.icon} {t(a.title)}</h1><p className="mt-2 max-w-2xl text-night-foreground/75">{t(a.description)}</p>
    <div className="my-5 flex flex-wrap items-center gap-2" role="group" aria-label={t(p('Difficulty','Dificultad'))}>{DIFFICULTIES.map(d=><Button key={d.id} variant={saved.difficulty===d.id?'default':'outline'} aria-pressed={saved.difficulty===d.id} disabled={saved.stage>0 || saved.completed} onClick={()=>update({}, { difficulty:d.id })}>{t(d.label)}</Button>)}<Button variant="ghost" className="ml-auto" onClick={()=>setMentor(!mentor)} aria-expanded={mentor}><Bot/>{t(p('Ask Sparky','Pregunta a Sparky'))}</Button></div>
    {mentor && <section className="sq-mentor mb-6"><div className="flex items-start gap-3"><HelperAvatar outfit={outfit} className="size-16 shrink-0"/><div><h2 className="font-bold">{outfit.name}</h2><p>{t(hint)}</p><SpeakButton text={t(hint)}/></div></div><HelperChat name={outfit.name} grade={grade} context={`${a.title.en}. ${hint.en}. Difficulty: ${saved.difficulty}. Stage: ${saved.stage}.`}/></section>}
    {hydrated ? children : <p>{t(p('Opening your adventure…','Abriendo tu aventura…'))}</p>}
  </div></div>;
}
export function Instruction({ text }: { text: L }) { const { t }=useProgress(); return <div className="my-4 flex items-start justify-between gap-3"><p className="max-w-3xl leading-relaxed">{t(text)}</p><SpeakButton text={t(text)}/></div>; }
export function Certificate({ id }: { id: AdventureId }) {
  const {t}=useProgress(); const {saved}=useAdventure(id); const a=ADVENTURES.find(x=>x.id===id); if(!a)return null;
  const download=()=>{const title=t(a.title);const content=`BrainSpark — ${t(p('Certificate of achievement','Certificado de logro'))}\n\n${title}\n${t(p('Adventure completed','Aventura completada'))}\n${t(DIFFICULTIES.find(d=>d.id===saved.difficulty)?.label ?? p('Beginner','Principiante'))}\n100 Spark Rewards · ★\n${new Date(saved.updatedAt).toLocaleDateString()}\n\nBrainSpark — Learn · Play · Explore · Grow`;
    const url=URL.createObjectURL(new Blob([content],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download=`brainspark-${id}-certificate.txt`;link.click();URL.revokeObjectURL(url);};
  return <section className="sq-certificate mt-8 text-center"><Award className="mx-auto size-14 text-gold"/><p className="mt-3 text-sm font-bold uppercase">BrainSpark · SparkQuest</p><h2 className="mt-3 text-3xl font-bold">{t(p('Adventure complete!','¡Aventura completada!'))}</h2><p className="mt-3 text-xl">{t(a.title)}</p><p className="mt-2">★ 100 {t(p('Spark Rewards','Recompensas Spark'))} · {t(p('Achievement badge earned','Insignia obtenida'))}</p><p className="my-5">{t(p('Curiosity. Persistence. Real-world thinking.','Curiosidad. Perseverancia. Pensamiento práctico.'))}</p><div className="flex flex-wrap justify-center gap-3"><Button onClick={download}><Download/>{t(p('Save certificate','Guardar certificado'))}</Button><Button asChild variant="outline"><Link to="/dashboard">{t(p('My progress','Mi progreso'))}</Link></Button></div></section>;
}
export function SequencePuzzle({ items, hint, onSolve, memory = false, advanced = false }: { items: L[]; hint:L; onSolve:()=>void; memory?:boolean; advanced?:boolean }) {
  const {t}=useProgress(); const [chosen,setChosen]=useState<number[]>([]);const [error,setError]=useState(false);const [show,setShow]=useState(!memory); const [help,setHelp]=useState(false); const [studied,setStudied]=useState(false);
  const order=items.map((_,i)=>i).reverse(); const options=advanced?[...order,items.length]:order;
  const add=(i:number)=>{if(!chosen.includes(i)){setChosen([...chosen,i]);setError(false);}};
  return <div className="sq-puzzle">
    {memory && <><Button variant="outline" onClick={()=>{setShow(!show);setStudied(true);}}>{t(show?p('Hide the pattern','Ocultar patrón'):p('Study the pattern','Estudiar patrón'))}</Button>{show&&<p className="my-4 text-xl">{items.map(x=>t(x)).join(' → ')}</p>}</>}
    {(!memory || (studied && !show)) && <><div className="my-4 flex flex-wrap gap-2">{options.map(i=><Button key={i} variant="outline" disabled={chosen.includes(i)} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',String(i))} onClick={()=>add(i)}>{items[i]?t(items[i]):t(p('Skip the evidence','Ignorar las pruebas'))}</Button>)}</div><ol className="grid gap-2" onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();const n=Number(e.dataTransfer.getData('text/plain'));if(options.includes(n))add(n);}} aria-label={t(p('Your sequence','Tu secuencia'))}>{items.map((_,i)=><li key={i} className="sq-slot">{i+1}. {chosen[i]!==undefined ? t(items[chosen[i] ?? -1] ?? p('Skip the evidence','Ignorar las pruebas')) : '…'}</li>)}</ol><div className="mt-4 flex flex-wrap gap-2"><Button disabled={chosen.length!==items.length} onClick={()=>{if(chosen.every((v,i)=>v===i))onSolve();else{setError(true);setHelp(true);}}}>{t(p('Try the sequence','Probar secuencia'))}</Button><Button variant="outline" onClick={()=>{setChosen([]);setError(false);}}>{t(p('Clear','Borrar'))}</Button><Button variant="ghost" onClick={()=>setHelp(!help)}>{t(p('Hint','Pista'))}</Button></div></>}
    {error&&<p role="status" className="mt-3 font-bold text-secondary">{t(p('Not yet! Let’s think it through step by step. Clear the sequence and try another order.','¡Todavía no! Pensemos paso a paso. Borra la secuencia y prueba otro orden.'))}</p>}{help&&<p className="mt-3">🤖 {t(hint)}</p>}
  </div>;
}
