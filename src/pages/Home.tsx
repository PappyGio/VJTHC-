import type { Section } from "../data/content";
import { ArrowRight, CalendarDays, Camera, Trophy, Gamepad2, Utensils, Compass, Ticket, Sparkles } from "lucide-react";
import FeatureCard from "../components/FeatureCard";

function Home({ go }: { go: (s: Section) => void }) {
  return <div>
    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-10 sm:px-6 md:grid-cols-[.9fr_1.1fr] lg:px-8 lg:pb-16 lg:pt-14">
      <div className="relative z-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e8d8a9] bg-[#fff6d9] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#765516]"><Sparkles size={13}/> A decade of shared stories</div>
        <h1 className="display-title text-5xl font-black leading-[.98] tracking-tight sm:text-6xl lg:text-[76px]">VJTHC <span className="block script-title">Memory Lane</span></h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">Relive the milestones, people, and student experiences that helped shape the VJTHC community. Discover the archive, take on tourism challenges, and learn through play.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button onClick={()=>go("Timeline")} className="rounded-full bg-[#12365f] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-950/10 transition hover:-translate-y-0.5 hover:bg-[#1d4c7c]">Start the journey <ArrowRight className="ml-2 inline" size={16}/></button>
          <button onClick={()=>go("Games")} className="rounded-full border border-[#c9d2dc] bg-white px-6 py-3 text-sm font-bold text-[#12365f] hover:bg-slate-50">Try a student game</button>
        </div>
        <div className="mt-8 flex items-center gap-4 text-xs font-semibold text-slate-500"><span className="flex items-center gap-1"><BookOpen size={14}/> Digital archive</span><span className="h-1 w-1 rounded-full bg-[#bd9b43]"/><span className="flex items-center gap-1"><Gamepad2 size={14}/> Learn by playing</span></div>
      </div>
      <div className="hero-collage">
        <div className="hero-main-photo">
          <div className="photo-stamp">VJTHC<br/><b>10</b></div>
          <div className="hero-photo-copy"><span>OUR STORIES</span><strong>One community.<br/>Many milestones.</strong><small>2016 — 2026</small></div>
          <div className="people-dots">{Array.from({length:54},(_,i)=><i key={i} style={{left:`${(i%9)*10+5}%`,top:`${Math.floor(i/9)*15+15}%`,background:["#e9bd68","#9b3b4c","#234d70","#d8d0b7"][i%4]}}/>)}</div>
        </div>
        <div className="hero-side hero-side-top"><span className="side-year">10TH</span><b>VJTHC<br/>MILESTONE</b><small>Honoring the journey</small></div>
        <div className="hero-side hero-side-bottom"><div className="festival-lines"><i/><i/><i/><i/><i/></div><b>Culture in motion</b><small>Student creativity • Shared heritage</small></div>
        <div className="collage-caption"><span>Explore, participate, and play!</span><span className="caption-spark">✦</span></div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard icon={<CalendarDays/>} title="Timeline" desc="Trace the key moments and milestones through the years." tone="navy" onClick={()=>go("Timeline")}/>
        <FeatureCard icon={<Camera/>} title="Gallery" desc="Browse highlights across food, culture, fashion, and technology." tone="gold" onClick={()=>go("Gallery")}/>
        <FeatureCard icon={<Trophy/>} title="Challenges" desc="Complete mini missions inspired by tourism and hospitality." tone="red" onClick={()=>go("Challenges")}/>
        <FeatureCard icon={<Gamepad2/>} title="Games" desc="Test your destination knowledge and guest-service skills." tone="navy" onClick={()=>go("Games")}/>
      </div>
    </section>
    <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="section-heading"><div><p className="eyebrow">The PAMANA pillars</p><h2>Four ways to tell our story.</h2></div><p>Connect the VJTHC milestone with the industries students are preparing to shape.</p></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[
        {n:"01",t:"Food",d:"Local flavors, culinary heritage, and service.",i:<Utensils/>},
        {n:"02",t:"Culture",d:"Living traditions, identity, and destination stories.",i:<Compass/>},
        {n:"03",t:"Fashion",d:"Craft, creativity, and responsible design.",i:<Sparkles/>},
        {n:"04",t:"Technology",d:"Digital tools for smarter visitor experiences.",i:<Ticket/>}
      ].map(p=><div key={p.t} className="pillar-card"><div className="flex items-center justify-between"><span className="pillar-number">{p.n}</span>{p.i}</div><h3>{p.t}</h3><p>{p.d}</p></div>)}</div>
    </section>
  </div>;
}
export default Home;
