import React,{useEffect,useRef,useState,useCallback} from 'react'
import {ArrowRight,ExternalLink,Mail,MapPin,Phone,CircleCheck,Search,PenLine,Hammer,RefreshCw,Cpu,Bot,BarChart3} from 'lucide-react'

/* ═ Particles ═ */
function Particles(){const ref=useRef(null);useEffect(()=>{const c=ref.current,ctx=c.getContext('2d');let a;const ps=[];const N=50,D=120;let mx=-999,my=-999;const rs=()=>{c.width=c.parentElement.offsetWidth;c.height=c.parentElement.offsetHeight;if(ps.length===0){for(let i=0;i<N;i++)ps.push({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.2,vy:(Math.random()-.5)*.2,r:Math.random()*1.2+.3})}else{ps.forEach(p=>{if(p.x>c.width)p.x=Math.random()*c.width;if(p.y>c.height)p.y=Math.random()*c.height})}};setTimeout(rs,50);window.addEventListener('resize',rs);const mm=e=>{mx=e.clientX;my=e.clientY};window.addEventListener('mousemove',mm);const dr=()=>{ctx.clearRect(0,0,c.width,c.height);const rc=c.getBoundingClientRect();ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>c.width)p.vx*=-1;if(p.y<0||p.y>c.height)p.vy*=-1;const dx=mx-rc.left-p.x,dy=my-rc.top-p.y,d=Math.sqrt(dx*dx+dy*dy);if(d<250){p.vx+=dx*.00015;p.vy+=dy*.00015}ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle=`rgba(139,92,246,${.18+Math.sin(Date.now()*.001+p.x*.005)*.08})`;ctx.fill()});for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const dx=ps[i].x-ps[j].x,dy=ps[i].y-ps[j].y,d=Math.sqrt(dx*dx+dy*dy);if(d<D){ctx.beginPath();ctx.moveTo(ps[i].x,ps[i].y);ctx.lineTo(ps[j].x,ps[j].y);ctx.strokeStyle=`rgba(139,92,246,${.05*(1-d/D)})`;ctx.lineWidth=.5;ctx.stroke()}}a=requestAnimationFrame(dr)};dr();return()=>{cancelAnimationFrame(a);window.removeEventListener('resize',rs);window.removeEventListener('mousemove',mm)}},[]);return<canvas ref={ref} className="ptc"/>}

/* ═ Utils ═ */
function CG(){const[p,s]=useState({x:-400,y:-400});useEffect(()=>{const h=e=>s({x:e.clientX,y:e.clientY});window.addEventListener('mousemove',h);return()=>window.removeEventListener('mousemove',h)},[]);return<div className="cg hidden lg:block" style={{left:p.x,top:p.y}}/>}
function SP(){const[p,s]=useState(0);useEffect(()=>{const h=()=>{const t=document.documentElement.scrollHeight-window.innerHeight;s(t>0?window.scrollY/t:0)};window.addEventListener('scroll',h,{passive:true});return()=>window.removeEventListener('scroll',h)},[]);return<div className="fixed top-0 left-0 right-0 h-[2px] z-[100]"><div className="spb h-full" style={{transform:`scaleX(${p})`}}/></div>}
function R({children,className='',d=''}){const ref=useRef(null);useEffect(()=>{const el=ref.current;if(!el)return;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){el.classList.add('vis');o.unobserve(el)}},{threshold:.08,rootMargin:'0px 0px -30px 0px'});o.observe(el);return()=>o.disconnect()},[]);return<div ref={ref} className={`rv ${d} ${className}`}>{children}</div>}
function Ty({text,speed=42}){const[v,s]=useState('');const[done,f]=useState(false);useEffect(()=>{let i=0;const iv=setInterval(()=>{if(i<=text.length){s(text.slice(0,i));i++}else{f(true);clearInterval(iv)}},speed);return()=>clearInterval(iv)},[text,speed]);return<>{v}{!done&&<span className="bk text-violet-400/70">|</span>}</>}
function MB({children,href,className='',target,rel}){const ref=useRef(null);const hm=useCallback(e=>{const el=ref.current;if(!el)return;const r=el.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const dx=e.clientX-cx,dy=e.clientY-cy;if(Math.sqrt(dx*dx+dy*dy)<120)el.style.transform=`translate(${dx*.15}px,${dy*.15}px)`;else el.style.transform='translate(0,0)'},[]);const hl=useCallback(()=>{if(ref.current)ref.current.style.transform='translate(0,0)'},[]);return<a ref={ref} href={href} target={target} rel={rel} className={`mb ${className}`} onMouseMove={hm} onMouseLeave={hl}>{children}</a>}
function Ct({end,suffix=''}){const[v,s]=useState(0);const ref=useRef(null);useEffect(()=>{const el=ref.current;const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){const n=parseInt(end)||0;let c=0;const st=Math.max(1,Math.ceil(n/25));const iv=setInterval(()=>{c+=st;if(c>=n){s(n);clearInterval(iv)}else s(c)},50);o.unobserve(el)}},{threshold:.5});o.observe(el);return()=>o.disconnect()},[end]);return<span ref={ref}>{v}{suffix}</span>}
function Br({url,children}){return<div className="bch"><div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.04]"><div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80"/><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80"/><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80"/></div><div className="flex-1 mx-4 px-3 py-1 rounded-lg bg-white/[0.03] text-[10px] font-mono text-slate-600 truncate">{url}</div></div>{children}</div>}

const TOOLS=[{n:'GPT',g:'from-emerald-500/20 to-emerald-600/5'},{n:'Claude',g:'from-orange-500/20 to-orange-600/5'},{n:'Gemini',g:'from-blue-500/20 to-blue-600/5'},{n:'Codex',g:'from-green-500/20 to-green-600/5'},{n:'OpenClaw',g:'from-rose-500/20 to-rose-600/5'},{n:'Antigravity',g:'from-violet-500/20 to-violet-600/5'},{n:'Google AI Studio',g:'from-cyan-500/20 to-cyan-600/5'},{n:'n8n',g:'from-pink-500/20 to-pink-600/5'}]
const STEPS=[{n:'01',t:'Understand the business problem',icon:Search,c:'text-blue-400 bg-blue-500/10'},{n:'02',t:'Design the AI workflow or report structure',icon:PenLine,c:'text-violet-400 bg-violet-500/10'},{n:'03',t:'Build a prototype, dashboard, or landing page',icon:Hammer,c:'text-fuchsia-400 bg-fuchsia-500/10'},{n:'04',t:'Review output and iterate until usable',icon:RefreshCw,c:'text-emerald-400 bg-emerald-500/10'}]

export default function App(){
  return(
    <div className="noise min-h-screen bg-[#06080f] text-slate-300 antialiased">
      <SP/><CG/>

      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-[#06080f]/60 backdrop-blur-2xl border-b border-white/[0.03]">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5"><div className="w-7 h-7 rounded-lg gbar flex items-center justify-center"><Cpu className="w-3.5 h-3.5 text-white"/></div><span className="font-bold text-[13px] text-white tracking-tight">NQB</span></div>
          <div className="hidden sm:flex gap-0.5">{['Projects','Tools','Process','Contact'].map(i=><a key={i} href={`#${i.toLowerCase()}`} className="px-3.5 py-1.5 text-[11px] font-medium text-slate-500 hover:text-white hover:bg-white/[0.04] rounded-lg transition-all duration-300">{i}</a>)}</div>
        </div>
      </nav>

      <main>
        {/* ═══ HERO ═══ */}
        <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
          <Particles/>
          <div className="absolute inset-0 pointer-events-none">
            <div className="o1 absolute -top-[5%] left-[5%] w-[550px] h-[550px] rounded-full bg-indigo-600/[0.1] blur-[140px]"/>
            <div className="o2 absolute top-[15%] right-0 w-[450px] h-[450px] rounded-full bg-violet-600/[0.08] blur-[130px]"/>
            <div className="o3 absolute bottom-0 left-[25%] w-[400px] h-[400px] rounded-full bg-fuchsia-600/[0.06] blur-[110px]"/>
          </div>
          <div className="dgrid absolute inset-0 opacity-50 pointer-events-none"/>

          <div className="max-w-6xl mx-auto px-6 pt-28 pb-10 relative z-10 w-full">
            {/* ── Centered Top ── */}
            <div className="text-center mb-14">
              <R><div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm mb-10"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/><span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.15em]"><Ty text="AI Automation & Marketing Operations"/></span></div></R>
              <R d="d1">
                <div className="relative inline-block">
                  <div className="grad-ring absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"/>
                  <h1 className="text-[clamp(3.2rem,8vw,6rem)] font-black leading-[1.08] tracking-[-0.04em] mb-8 relative z-10">
                    <span className="gt block">Nguyễn</span>
                    <span className="gt block">Quốc Bình</span>
                  </h1>
                </div>
              </R>
              <R d="d2"><p className="text-[17px] text-slate-400 leading-[1.75] max-w-[520px] mx-auto mb-10">I combine nearly 5 years of B2B Sales & Marketing experience with hands-on AI tools, workflow automation, business reporting, and AI product prototyping.</p></R>
              <R d="d3"><div className="flex flex-wrap justify-center gap-3"><MB href="#projects" className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gbar text-white text-[13px] font-semibold bg shadow-lg shadow-indigo-500/20 transition-all">View Projects<ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"/></MB><MB href="#contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-slate-400 text-[13px] font-medium border border-white/[0.06] hover:border-white/[0.12] hover:text-white hover:bg-white/[0.02] transition-all">Contact Me</MB></div></R>
            </div>

            {/* ── Bottom Row: Terminal + Stats ── */}
            <R d="d4">
              <div className="flex flex-col lg:flex-row gap-5">
                {/* Terminal */}
                <div className="gc shimmer rounded-[20px] overflow-hidden flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 px-5 py-3 border-b border-white/[0.04]"><div className="flex gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80"/><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80"/><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80"/></div><span className="ml-auto text-[10px] text-slate-700 font-mono">workflow.sh</span></div>
                  <div className="p-6 font-mono text-[12.5px] leading-[2.3] text-slate-500">
                    <p><span className="text-indigo-400">❯</span> analyze <span className="text-slate-400">--input</span> <span className="text-amber-400/70">"business_problem"</span></p>
                    <p><span className="text-indigo-400">❯</span> design <span className="text-slate-400">--spec</span> <span className="text-amber-400/70">"ai_workflow"</span></p>
                    <p><span className="text-indigo-400">❯</span> build <span className="text-slate-400">--out</span> <span className="text-amber-400/70">"dashboard | mvp"</span></p>
                    <p><span className="text-indigo-400">❯</span> review <span className="text-slate-400">--iterate</span> <span className="text-amber-400/70">"until_usable"</span></p>
                    <p className="mt-2 text-emerald-400/70">✓ pipeline complete<span className="bk text-slate-600 ml-1">▊</span></p>
                  </div>
                </div>
                {/* Stats */}
                <div className="flex flex-row lg:flex-col gap-3 lg:w-44 shrink-0">
                  {[['8','','AI Tools'],['2','','Live Projects'],['5','y','B2B Exp.']].map(([v,s,l])=>(
                    <div key={l} className="gc rounded-2xl p-5 text-center flex-1 flex flex-col justify-center"><p className="text-2xl font-black gt"><Ct end={v} suffix={s}/></p><p className="text-[9px] text-slate-600 uppercase tracking-[0.15em] mt-1.5">{l}</p></div>
                  ))}
                </div>
              </div>
            </R>
          </div>
        </section>

        <div className="sl"/>

        {/* ═══ TOOLS ═══ */}
        <section id="tools" className="relative py-24">
          <div className="absolute top-[10%] left-[15%] w-[400px] h-[300px] rounded-full bg-violet-600/[0.04] blur-[100px] pointer-events-none"/>
          <div className="max-w-6xl mx-auto px-6">
            <R><p className="text-[11px] font-semibold text-indigo-400/80 uppercase tracking-[0.2em] mb-4">Toolkit</p></R>
            <R d="d1"><h2 className="text-3xl md:text-4xl font-black gt inline-block mb-4">AI Tools</h2></R>
            <R d="d2"><p className="text-[15px] text-slate-500 max-w-lg mb-12">Tools I use for AI workflow, content generation, app prototyping, visual creation, and review.</p></R>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {TOOLS.map((t,i)=><R key={t.n} d={`d${i+1}`}><div className={`tc bg-gradient-to-br ${t.g}`}><p className="text-[13px] font-semibold text-white relative z-10">{t.n}</p></div></R>)}
            </div>
          </div>
        </section>

        <div className="sl"/>

        {/* ═══ PROJECTS ═══ */}
        <section id="projects" className="relative py-24">
          <div className="absolute top-[20%] right-[5%] w-[450px] h-[450px] rounded-full bg-indigo-600/[0.04] blur-[110px] pointer-events-none"/>
          <div className="max-w-6xl mx-auto px-6">
            <R><p className="text-[11px] font-semibold text-indigo-400/80 uppercase tracking-[0.2em] mb-4">Portfolio</p></R>
            <R d="d1"><h2 className="text-3xl md:text-4xl font-black gt inline-block mb-4">Featured Projects</h2></R>
            <R d="d2"><p className="text-[15px] text-slate-500 max-w-lg mb-14">Real projects with live demos — click through to interact.</p></R>

            {/* P1 */}
            <R className="mb-12">
              <div className="gc shimmer rounded-[20px] overflow-hidden">
                <div className="h-[3px] gbar"/>
                <Br url="https://revenue-dashboard-fawn-six.vercel.app"><div className="w-full h-[560px]"><iframe src="https://revenue-dashboard-fawn-six.vercel.app" className="w-full h-full border-none" title="Revenue Intelligence Dashboard" loading="lazy"/></div></Br>
                <div className="p-8 lg:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 mb-5"><span className="lp px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/15">Live</span><BarChart3 className="w-3.5 h-3.5 text-slate-700"/></div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">Revenue Intelligence Dashboard</h3>
                      <p className="text-[14px] text-slate-500 leading-[1.7] mb-6 max-w-lg">An AI-assisted business reporting project built as a standalone HTML dashboard to present revenue concentration risk, KPI cards, interactive charts, risk alerts, and executive-style business insights.</p>
                      <MB href="https://revenue-dashboard-fawn-six.vercel.app" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.06] text-indigo-400 text-[13px] font-medium hover:border-indigo-500/20 hover:bg-indigo-500/[0.04] transition-all">Open full dashboard<ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"/></MB>
                    </div>
                    <ul className="grid grid-cols-1 gap-2.5 shrink-0 lg:pt-8">{['AI-assisted business reporting','KPI cards and dashboard layout','Revenue concentration analysis','Risk alert and insight summary','HTML dashboard for business review'].map(i=><li key={i} className="flex items-center gap-2 text-[12px] text-slate-500"><CircleCheck className="w-3.5 h-3.5 text-indigo-500/60 shrink-0"/>{i}</li>)}</ul>
                  </div>
                </div>
              </div>
            </R>

            {/* P2 */}
            <R>
              <div className="gc shimmer rounded-[20px] overflow-hidden">
                <div className="h-[3px] gbar"/>
                <Br url="https://www.genstudioapp.com"><div className="w-full h-[560px]"><iframe src="https://www.genstudioapp.com/" className="w-full h-full border-none" title="GenStudio Live Landing Page" loading="lazy"/></div></Br>
                <div className="p-8 lg:p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 mb-5"><span className="px-2.5 py-0.5 rounded-full bg-violet-500/10 text-violet-400 text-[10px] font-bold uppercase tracking-wider border border-violet-500/15">Published</span><Bot className="w-3.5 h-3.5 text-slate-700"/></div>
                      <h3 className="text-xl font-bold text-white mb-3 tracking-tight">KOL Studio Gen / GenStudio Landing Page</h3>
                      <p className="text-[14px] text-slate-500 leading-[1.7] mb-6 max-w-lg">A published product landing page presenting a personal AI image generation app prototype built on Google AI Studio.</p>
                      <MB href="https://genstudioapp.com" target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.06] text-violet-400 text-[13px] font-medium hover:border-violet-500/20 hover:bg-violet-500/[0.04] transition-all">View live page<ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"/></MB>
                    </div>
                    <ul className="grid grid-cols-1 gap-2.5 shrink-0 lg:pt-8">{['AI app MVP prototyping','Google AI Studio practice','Product landing page structure','Visual proof presentation','Prompt-controlled workflow'].map(i=><li key={i} className="flex items-center gap-2 text-[12px] text-slate-500"><CircleCheck className="w-3.5 h-3.5 text-violet-500/60 shrink-0"/>{i}</li>)}</ul>
                  </div>
                </div>
              </div>
            </R>
          </div>
        </section>

        <div className="sl"/>

        {/* ═══ PROCESS ═══ */}
        <section id="process" className="relative py-24">
          <div className="absolute top-[30%] left-[10%] w-[350px] h-[350px] rounded-full bg-fuchsia-600/[0.04] blur-[100px] pointer-events-none"/>
          <div className="max-w-6xl mx-auto px-6">
            <R><p className="text-[11px] font-semibold text-indigo-400/80 uppercase tracking-[0.2em] mb-4">Workflow</p></R>
            <R d="d1"><h2 className="text-3xl md:text-4xl font-black gt inline-block mb-14">How I Work</h2></R>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {STEPS.map((s,i)=>{const I=s.icon;return<R key={s.n} d={`d${i+1}`}><div className="gc rounded-[20px] p-6 h-full"><div className={`w-10 h-10 rounded-xl ${s.c} flex items-center justify-center mb-5`}><I className="w-4 h-4"/></div><p className="text-[10px] font-bold font-mono text-slate-600 uppercase tracking-[0.15em] mb-2.5">Step {s.n}</p><p className="text-[14px] font-medium text-slate-200 leading-[1.6]">{s.t}</p></div></R>})}
            </div>
          </div>
        </section>

        <div className="sl"/>

        {/* ═══ CONTACT ═══ */}
        <section id="contact" className="relative py-24">
          <div className="absolute bottom-0 right-[10%] w-[400px] h-[400px] rounded-full bg-indigo-600/[0.04] blur-[100px] pointer-events-none"/>
          <R className="max-w-6xl mx-auto px-6">
            <div className="gc shimmer rounded-[20px] overflow-hidden">
              <div className="h-[3px] gbar"/>
              <div className="p-10 md:p-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-10 relative">
                <div className="absolute -top-20 -right-20 w-[250px] h-[250px] rounded-full bg-indigo-600/[0.04] blur-[80px] pointer-events-none"/>
                <div className="relative z-10">
                  <h2 className="text-2xl font-black gt inline-block mb-8">Contact</h2>
                  <div className="space-y-4">{[[Mail,'mailto:nguyenquocbinh840@gmail.com','nguyenquocbinh840@gmail.com'],[Phone,'tel:+84395051840','0395 051 840'],[MapPin,null,'TP.HCM']].map(([Ic,hr,tx])=><div key={tx} className="flex items-center gap-3.5 text-[14px] group"><div className="w-10 h-10 rounded-xl bg-indigo-500/[0.06] border border-indigo-500/[0.08] flex items-center justify-center group-hover:border-indigo-500/20 transition-colors"><Ic className="w-4 h-4 text-indigo-400/70"/></div>{hr?<a href={hr} className="text-slate-400 hover:text-white transition-colors">{tx}</a>:<span className="text-slate-500">{tx}</span>}</div>)}</div>
                </div>
                <MB href="mailto:nguyenquocbinh840@gmail.com" className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-xl gbar text-white text-[14px] font-semibold bg shadow-lg shadow-indigo-500/20 transition-all shrink-0 relative z-10">Contact Me<Mail className="w-4 h-4 group-hover:rotate-6 transition-transform"/></MB>
              </div>
            </div>
          </R>
        </section>
      </main>

      <footer className="border-t border-white/[0.03] py-8"><div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-3"><p className="text-[11px] text-slate-700">© {new Date().getFullYear()} Nguyễn Quốc Bình</p><p className="text-[10px] text-slate-800 font-mono uppercase tracking-[0.12em]">built with ai-assisted workflow</p></div></footer>
    </div>
  )
}
