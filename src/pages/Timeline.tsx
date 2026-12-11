import PageIntro from "../components/PageIntro";
import { timeline } from "../data/content";

function TimelinePage() {
  return <><PageIntro eyebrow="The journey so far" title="Milestones worth remembering." desc="A growing timeline of the people, ideas, and shared experiences behind the VJTHC community. Add verified event dates and captions as your archive develops."/><div className="mx-auto max-w-5xl px-4 pb-10 sm:px-6"><div className="timeline-list">{timeline.map((item,i)=><article className="timeline-item" key={item.year}><div className="timeline-year">{item.year}</div><div className="timeline-dot"/><div className="timeline-card"><div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full bg-[#fff2c8] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#765516]">{item.tag}</span><span className="text-xs text-slate-400">Milestone {String(i+1).padStart(2,"0")}</span></div><h2>{item.title}</h2><p>{item.text}</p></div></article>)}</div></div></>;
}
export default TimelinePage;
