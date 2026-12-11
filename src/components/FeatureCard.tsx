import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

function FeatureCard({icon,title,desc,tone,onClick}:{icon:ReactNode,title:string,desc:string,tone:string,onClick:()=>void}) {
  return <button onClick={onClick} className={`feature-card ${tone}`}><span className="feature-icon">{icon}</span><span className="min-w-0 flex-1 text-left"><b>{title}</b><small>{desc}</small></span><ArrowRight size={18}/></button>;
}
export default FeatureCard;
