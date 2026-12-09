import { useState } from "react";
import { useProgress } from "@/lib/progress";
import { yearFor } from "@/content/curriculum";
import { PracticeQuestion } from "./QuestionCard";
export function ExtraSchoolGames(){
 const {grade,t}=useProgress();
 const [mode,setMode]=useState<"review"|"detective"|"memory"|null>(null);
 const [step,setStep]=useState(0);const [feedback,setFeedback]=useState("");
 const [flipped,setFlipped]=useState<number[]>([]);const [matched,setMatched]=useState<number[]>([]);
 const year=grade?yearFor(grade):[];
 const days=year.slice(0,6);const day=days[step%Math.max(1,days.length)];
 const questions=days.flatMap(d=>d.practice);
 const question=questions[step];
 const cards=days.slice(0,4).map(d=>t(d.skills[0]!));
 const order=[0,2,1,3,2,0,3,1].filter(i=>i<cards.length);
 const reset=()=>{setStep(0);setFeedback("");setFlipped([]);setMatched([]);};
 const options=[{id:"review" as const,title:{en:"Lesson Quest",es:"Misión de lecciones"},desc:{en:"Learn a concept, then practice it.",es:"Aprende un concepto y practícalo."}},{id:"detective" as const,title:{en:"Knowledge Detective",es:"Detective del conocimiento"},desc:{en:"Solve a series of grade-level questions.",es:"Resuelve preguntas de tu grado."}},{id:"memory" as const,title:{en:"Memory Match",es:"Memoria"},desc:{en:"Find pairs of lesson concepts.",es:"Encuentra pares de conceptos."}}];
 const btn="rounded-xl bg-teal-700 px-4 py-3 font-bold text-white";
 return <section className="mt-8 space-y-4"><h2 className="text-2xl font-bold">{t({en:"Interactive learning arcade",es:"Juegos de aprendizaje interactivo"})}</h2>{!grade?<p>{t({en:"Choose a grade to unlock these activities.",es:"Elige un grado para desbloquear estas actividades."})}</p>:!mode?<div className="grid gap-3 sm:grid-cols-3">{options.map((o,i)=><button key={o.id} className="rounded-3xl border border-border bg-card p-5 text-left shadow-soft" onClick={()=>{reset();setMode(o.id);}}><div className="text-4xl">{["📚","🔎","🧠"][i]}</div><h3 className="mt-2 text-xl font-bold">{t(o.title)}</h3><p>{t(o.desc)}</p></button>)}</div>:<div className="space-y-4 rounded-3xl border border-border bg-card p-5"><button className="font-bold" onClick={()=>{setMode(null);reset();}}>← {t({en:"All arcade games",es:"Todos los juegos"})}</button><h3 className="text-xl font-bold">{t(options.find(o=>o.id===mode)!.title)}</h3>
 {mode==="memory"?<><p>{t({en:"Find two matching lesson titles.",es:"Encuentra dos títulos iguales."})}</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{order.map((v,i)=><button key={i} disabled={matched.includes(i)||flipped.includes(i)} className="min-h-24 rounded-xl border bg-muted p-3 font-bold" onClick={()=>{if(flipped.length===2){setFlipped([i]);setFeedback("");return;}const next=[...flipped,i];setFlipped(next);if(next.length===2){if(order[next[0]]===v){setMatched(m=>[...m,...next]);setFeedback("✓");}else setFeedback(t({en:"Try another pair.",es:"Prueba otro par."}));}}}>{matched.includes(i)||flipped.includes(i)?cards[v]:"❔"}</button>)}</div><p role="status">{matched.length===order.length?t({en:"All pairs found! 🏆",es:"¡Todos los pares encontrados! 🏆"}):feedback}</p></>:mode==="review"?day&&step<days.length?<><h4 className="text-lg font-bold">{t(day.skills[0]!)}</h4><p>{t(day.lesson[0]!.body)}</p>{day.practice[0]&&<PracticeQuestion key={day.id} q={day.practice[0]} coach onCorrect={()=>setStep(s=>s+1)}/>}</>:<p>🏆 {t({en:"Quest complete!",es:"¡Misión completada!"})}</p>:question&&step<10?<><p>{step+1}/ {Math.min(questions.length,10)}</p><PracticeQuestion key={question.id+"-"+step} q={question} coach onCorrect={()=>setStep(s=>s+1)}/></>:<p>🏆 {t({en:"Case solved!",es:"¡Caso resuelto!"})}</p>}
 <button className={btn} onClick={reset}>{t({en:"Restart activity",es:"Reiniciar actividad"})}</button></div>}</section>;
}
