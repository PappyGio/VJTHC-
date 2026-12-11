import { useState } from "react";
import { MapPin, Utensils, Hotel, Clock3, CheckCircle2, ArrowRight } from "lucide-react";
import PageIntro from "../components/PageIntro";
import type { Section } from "../data/content";

function ChallengesPage({go}:{go:(s:Section)=>void}) {
  const [done,setDone] = useState<string[]>([]);
  const tasks = [
    {id:"route",title:"Build a Cebu day route",desc:"Arrange a realistic visitor day with a heritage stop, lunch, and a local experience.",tag:"Tour planning",time:"10–15 min",icon:<MapPin/>},
    {id:"guest",title:"Handle a guest request",desc:"Choose a professional response to a hotel guest who needs assistance.",tag:"Hospitality",time:"5 min",icon:<Hotel/>},
    {id:"menu",title:"Tell the food story",desc:"Match a local dish with the kind of story a tour guide should share.",tag:"Food heritage",time:"5 min",icon:<Utensils/>}
  ];
  return <><PageIntro eyebrow="Put your skills into practice" title="Student challenges." desc="Short, classroom-friendly missions based on real tasks in tourism and hospitality. Complete a challenge and keep track of your progress."/><div className="mx-auto grid max-w-7xl gap-5 px-4 pb-10 sm:px-6 md:grid-cols-3 lg:px-8">{tasks.map((t,i)=><article key={t.id} className="challenge-card"><div className="flex items-start justify-between"><span className="challenge-icon">{t.icon}</span>{done.includes(t.id)?<CheckCircle2 className="text-emerald-600"/>:<span className="text-xs font-bold text-slate-400">0{i+1} / 03</span>}</div><span className="mt-6 inline-block rounded-full bg-[#f7f0df] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#765516]">{t.tag}</span><h2>{t.title}</h2><p>{t.desc}</p><div className="mt-5 flex items-center gap-1 text-xs text-slate-400"><Clock3 size={14}/>{t.time}</div><button onClick={()=>setDone(prev=>prev.includes(t.id)?prev.filter(x=>x!==t.id):[...prev,t.id])} className={`mt-5 w-full rounded-full px-4 py-3 text-sm font-bold ${done.includes(t.id)?"bg-emerald-50 text-emerald-700":"bg-[#12365f] text-white hover:bg-[#1c4b7c]"}`}>{done.includes(t.id)?"Completed ✓":"Mark as complete"}</button></article>)}</div><div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8"><div className="rounded-3xl bg-[#f1eadb] p-6 sm:flex sm:items-center sm:justify-between"><div><p className="eyebrow">Ready for a quick round?</p><h3 className="mt-1 text-2xl font-black">Turn your knowledge into points.</h3><p className="mt-1 text-sm text-slate-600">Try the interactive tourism and hospitality games.</p></div><button onClick={()=>go("Games")} className="mt-4 rounded-full bg-[#a32642] px-5 py-3 text-sm font-bold text-white sm:mt-0">Go to games <ArrowRight className="ml-2 inline" size={15}/></button></div></div></>;
}
export default ChallengesPage;
