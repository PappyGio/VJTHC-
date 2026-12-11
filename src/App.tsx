import { useState } from "react";
import { ArrowRight, Menu, X, Users } from "lucide-react";
import Home from "./pages/Home";
import TimelinePage from "./pages/Timeline";
import GalleryPage from "./pages/Gallery";
import ChallengesPage from "./pages/Challenges";
import GamesPage from "./pages/Games";
import { galleryItems, type GameId, type Section } from "./data/content";

export default function App() {
  const [section, setSection] = useState<Section>("Home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [scores, setScores] = useState<Record<GameId, number>>({ destination: 0, frontdesk: 0, foodtrail: 0 });
  const [played, setPlayed] = useState<GameId[]>([]);
  const [showProfile, setShowProfile] = useState(false);

  const go = (next: Section) => {
    setSection(next); setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const filteredGallery = galleryItems.filter(item => {
    const matchesCategory = galleryFilter === "All" || item.category === galleryFilter;
    const term = search.toLowerCase();
    return matchesCategory && `${item.title} ${item.note} ${item.category}`.toLowerCase().includes(term);
  });
  const finishGame = (id: GameId, score: number) => {
    setScores(prev => ({ ...prev, [id]: Math.max(prev[id], score) }));
    setPlayed(prev => prev.includes(id) ? prev : [...prev, id]);
  };
  const navItems: Section[] = ["Home", "Timeline", "Gallery", "Challenges", "Games"];

  return <div className="min-h-screen bg-[#fbfaf6] text-[#142d4e]">
    <div className="top-ribbon" />
    <header className="sticky top-0 z-40 border-b border-[#e9e2d4] bg-[#fffefa]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button onClick={()=>go("Home")} className="flex items-center gap-3 text-left" aria-label="Go to home">
          <div className="brand-mark"><span>10</span><small>TH</small></div>
          <div className="leading-tight"><div className="text-[17px] font-black tracking-tight">VJTHC <span className="text-[#a51f3d]">MEMORY LANE</span></div><div className="text-[9px] font-bold uppercase tracking-[.19em] text-slate-500">Digital media heritage archive</div></div>
        </button>
        <nav className="hidden items-center gap-1 md:flex">{navItems.map(item=><button key={item} onClick={()=>go(item)} className={`nav-link ${section===item?"active":""}`}>{item}</button>)}</nav>
        <div className="hidden items-center gap-2 md:flex">
          <button onClick={()=>setShowProfile(!showProfile)} className="rounded-full border border-slate-200 p-2 hover:bg-slate-50" aria-label="Student profile"><Users size={18}/></button>
          <button onClick={()=>go("Games")} className="rounded-full bg-[#12365f] px-4 py-2 text-sm font-bold text-white hover:bg-[#1c4b7c]">Play & learn <ArrowRight size={15} className="ml-1 inline"/></button>
        </div>
        <button className="rounded-lg p-2 md:hidden" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">{mobileOpen?<X/>:<Menu/>}</button>
      </div>
      {mobileOpen && <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">{navItems.map(item=><button key={item} onClick={()=>go(item)} className="block w-full rounded-lg px-3 py-3 text-left font-semibold hover:bg-slate-50">{item}</button>)}</div>}
      {showProfile && <div className="absolute right-5 top-[68px] w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl"><p className="font-bold">Student activity card</p><p className="mt-1 text-sm text-slate-500">Your game progress is saved while this page is open.</p><div className="mt-3 flex justify-between text-sm"><span>Games played</span><b>{played.length}/3</b></div><div className="mt-2 flex justify-between text-sm"><span>Best total score</span><b>{Object.values(scores).reduce((a,b)=>a+b,0)} pts</b></div></div>}
    </header>
    <main>
      {section==="Home" && <Home go={go}/>}
      {section==="Timeline" && <TimelinePage/>}
      {section==="Gallery" && <GalleryPage filter={galleryFilter} setFilter={setGalleryFilter} search={search} setSearch={setSearch} items={filteredGallery}/>}
      {section==="Challenges" && <ChallengesPage go={go}/>}
      {section==="Games" && <GamesPage scores={scores} played={played} finishGame={finishGame}/>}
    </main>
    <footer className="mt-20 border-t border-[#e7dfd0] bg-[#102f54] text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div><div className="text-xl font-black">VJTHC <span className="text-[#f4c642]">MEMORY LANE</span></div><p className="mt-2 max-w-sm text-sm leading-6 text-blue-100/75">A student-friendly digital archive celebrating the stories, people, and experiences behind the VJTHC milestones.</p></div>
        <div><p className="font-bold">Discover</p><div className="mt-3 grid gap-2 text-sm text-blue-100/75">{navItems.slice(1).map(n=><button key={n} className="w-fit hover:text-white" onClick={()=>go(n)}>{n}</button>)}</div></div>
        <div><p className="font-bold">The four pillars</p><div className="mt-3 flex flex-wrap gap-2">{["Food","Culture","Fashion","Technology"].map(x=><span key={x} className="rounded-full border border-white/20 px-3 py-1 text-xs text-blue-100">{x}</span>)}</div><p className="mt-5 text-xs text-blue-100/60">Prototype concept • VJTHC 10th milestone</p></div>
      </div>
    </footer>
  </div>;
}
