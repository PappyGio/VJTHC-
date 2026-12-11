function PageIntro({eyebrow,title,desc}:{eyebrow:string,title:string,desc:string}) {
  return <div className="mx-auto max-w-7xl px-4 pb-8 pt-12 sm:px-6 lg:px-8"><p className="eyebrow">{eyebrow}</p><h1 className="mt-2 text-4xl font-black tracking-tight sm:text-5xl">{title}</h1><p className="mt-3 max-w-2xl leading-7 text-slate-600">{desc}</p></div>;
}
export default PageIntro;
