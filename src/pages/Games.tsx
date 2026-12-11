import { useState } from "react";
import { ArrowRight, Compass, Hotel, Utensils } from "lucide-react";
import PageIntro from "../components/PageIntro";
import GameRunner from "../games/GameRunner";
import { gameNames, type GameId } from "../data/content";

type Props = {
  scores: Record<GameId, number>;
  played: GameId[];
  finishGame: (id: GameId, score: number) => void;
};

export default function GamesPage({ scores, played, finishGame }: Props) {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  return <>
    <PageIntro eyebrow="Learn by playing" title="Tourism & hospitality games."
      desc="Quick interactive activities designed for tourism and hospitality students. Practice destination knowledge, guest service, and local food storytelling." />
    <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
      {!activeGame ? <>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#e8dfcc] bg-white p-4">
          <div><b className="text-sm">Your game progress</b><p className="mt-1 text-xs text-slate-500">Scores stay on this page while your session is open.</p></div>
          <div className="flex gap-5 text-right">
            <div><b className="block text-xl">{played.length}/3</b><span className="text-[10px] uppercase tracking-wider text-slate-400">Played</span></div>
            <div><b className="block text-xl">{Object.values(scores).reduce((a,b)=>a+b,0)}</b><span className="text-[10px] uppercase tracking-wider text-slate-400">Points</span></div>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {([
            {id:"destination" as GameId,icon:<Compass/>,type:"Tour guiding",title:gameNames.destination,desc:"Identify the best destination based on a visitor's interests.",level:"Beginner",points:"3 questions"},
            {id:"frontdesk" as GameId,icon:<Hotel/>,type:"Hotel operations",title:gameNames.frontdesk,desc:"Make guest-friendly decisions at a busy hotel front desk.",level:"Beginner",points:"3 scenarios"},
            {id:"foodtrail" as GameId,icon:<Utensils/>,type:"Culinary tourism",title:gameNames.foodtrail,desc:"Connect Cebu food specialties with their local stories.",level:"Beginner",points:"3 questions"}
          ]).map((g,i)=><article key={g.id} className="game-card">
            <div className={`game-card-top game-${i}`}><span className="game-icon">{g.icon}</span><span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#12365f]">{g.level}</span></div>
            <div className="p-5"><p className="text-[10px] font-black uppercase tracking-widest text-[#a32642]">{g.type}</p><h2 className="mt-2 text-2xl font-black">{g.title}</h2><p className="mt-2 min-h-[48px] text-sm leading-6 text-slate-600">{g.desc}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-400"><span>{g.points}</span><span>{played.includes(g.id)?`Best: ${scores[g.id]} pts`:"Not played yet"}</span></div>
              <button onClick={()=>setActiveGame(g.id)} className="mt-5 w-full rounded-full bg-[#12365f] px-4 py-3 text-sm font-bold text-white hover:bg-[#1c4b7c]">{played.includes(g.id)?"Play again":"Start game"} <ArrowRight className="ml-1 inline" size={15}/></button>
            </div>
          </article>)}
        </div>
      </> : <GameRunner key={activeGame} game={activeGame} onBack={()=>setActiveGame(null)} onFinish={finishGame}/>}
    </div>
  </>;
}
