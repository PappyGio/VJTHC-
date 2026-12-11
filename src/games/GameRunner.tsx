import { useState } from "react";
import { Trophy, CheckCircle2, RotateCcw, ChevronRight } from "lucide-react";
import type { GameId } from "../data/content";
import { questionSets } from "./questions";

function GameRunner({game,onBack,onFinish}:{game:GameId,onBack:()=>void,onFinish:(g:GameId,s:number)=>void}) {
  const questions = questionSets[game];
  const [step,setStep] = useState(0);
  const [selected,setSelected] = useState<number|null>(null);
  const [answers,setAnswers] = useState<number[]>([]);
  const [finished,setFinished] = useState(false);
  const current = questions[step];
  const score = answers.reduce((total,a,i)=>total+(a===questions[i].answer?10:0),0);
  const choose = (i:number) => { if(selected===null) setSelected(i); };
  const next = () => {
    if(selected===null) return;
    const nextAnswers=[...answers,selected]; setAnswers(nextAnswers); setSelected(null);
    if(step===questions.length-1) { const final=nextAnswers.reduce((t,a,i)=>t+(a===questions[i].answer?10:0),0); setFinished(true); onFinish(game,final); }
    else setStep(step+1);
  };
  const restart=()=>{setStep(0);setSelected(null);setAnswers([]);setFinished(false);};
  return <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#e7dfd0] bg-white shadow-sm">
    <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><button onClick={onBack} className="text-sm font-bold text-slate-500 hover:text-[#12365f]">← All games</button><span className="text-xs font-bold uppercase tracking-widest text-[#a32642]">{gameNames[game]}</span></div>
    {!finished ? <div className="p-5 sm:p-8"><div className="mb-6 flex items-center justify-between"><span className="text-xs font-bold text-slate-400">QUESTION {step+1} OF {questions.length}</span><span className="text-xs font-bold text-[#12365f]">{Math.round((step/questions.length)*100)}% complete</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#e5b83e] transition-all" style={{width:`${(step/questions.length)*100}%`}}/></div><h2 className="mt-8 text-2xl font-black leading-snug sm:text-3xl">{current.prompt}</h2><div className="mt-6 grid gap-3">{current.options.map((option,i)=><button key={option} onClick={()=>choose(i)} className={`answer-option ${selected===i?"chosen":""} ${selected!==null&&i===current.answer?"correct":""} ${selected===i&&i!==current.answer?"wrong":""}`}><span className="answer-letter">{String.fromCharCode(65+i)}</span><span>{option}</span>{selected!==null&&i===current.answer&&<CheckCircle2 className="ml-auto text-emerald-600"/>}</button>)}</div>{selected!==null&&<div className="mt-5 rounded-xl bg-[#f5f2e9] p-4 text-sm leading-6 text-slate-600"><b className="text-[#12365f]">{selected===current.answer?"Good choice!":"Not quite."}</b> {current.explain}</div>}<div className="mt-7 flex justify-end"><button disabled={selected===null} onClick={next} className="rounded-full bg-[#12365f] px-6 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{step===questions.length-1?"See my result":"Next question"} <ChevronRight className="ml-1 inline" size={16}/></button></div></div> : <div className="p-8 text-center sm:p-12"><div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#fff3ce] text-[#9b6d13]"><Trophy size={30}/></div><p className="eyebrow mt-5">Round complete</p><h2 className="mt-2 text-4xl font-black">{score} <span className="text-xl text-slate-400">/ 30 pts</span></h2><p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">{score===30?"Excellent work! You made strong tourism and hospitality decisions.":score>=20?"Nice work. You have a good foundation—review the explanations and try again.":"Good start. Every question is a chance to strengthen your industry knowledge."}</p><div className="mt-7 flex flex-wrap justify-center gap-3"><button onClick={restart} className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold"><RotateCcw className="mr-1 inline" size={15}/> Play again</button><button onClick={onBack} className="rounded-full bg-[#12365f] px-5 py-3 text-sm font-bold text-white">Choose another game</button></div></div>}
  </div>;
}

export default App;
export default GameRunner;
