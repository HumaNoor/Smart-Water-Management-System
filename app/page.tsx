"use client";
import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownToLine, Droplets, Gauge, Waves, ShieldCheck, Clock3, FlaskConical, RotateCcw, Info } from "lucide-react";
import { advanceWaterLevel } from "../lib/water-model.mjs";

const clamp = (n:number,min:number,max:number)=>Math.min(max,Math.max(min,n));
function fmt(n:number,d=0){return n.toLocaleString("en-US",{maximumFractionDigits:d,minimumFractionDigits:d});}
export default function Home(){
 const [capacity,setCapacity]=useState(2000);
 const [level,setLevel]=useState(840);
 const [rate,setRate]=useState(24);
 const [threshold,setThreshold]=useState(90);
 const [running,setRunning]=useState(false);
 const [tab,setTab]=useState("Overview");
 const remaining=Math.max(0,capacity-level);
 const minutes=rate>0?remaining/rate:Infinity;
 const percent=level/capacity*100;
 const safeAt=capacity*threshold/100;
 const [duration,setDuration]=useState(60);
 const [elapsed,setElapsed]=useState(0);
 useEffect(()=>{if(!running)return;const id=window.setInterval(()=>{setElapsed(v=>v+1);setLevel(v=>advanceWaterLevel(v,rate,1,capacity));},1000);return()=>window.clearInterval(id);},[running,rate,capacity]);
 useEffect(()=>{if(level>=capacity)setRunning(false);},[level,capacity]);
 const data=useMemo(()=>Array.from({length:13},(_,i)=>({t:i*duration/12,h:Math.min(capacity,level+rate*i*duration/12)})),[capacity,level,rate,duration]);
 const path=data.map((p,i)=>`${i===0?"M":"L"} ${(i/12*600).toFixed(1)} ${(180-p.h/capacity*150).toFixed(1)}`).join(" ");
 const fullTime=Number.isFinite(minutes)?minutes:0;
 const alert=percent>=100?"Tank capacity reached":percent>=threshold?"Safety threshold reached":"System operating normally";
 function downloadReport(){
  const body=[["Metric","Value"],["Tank capacity",capacity+" L"],["Current level",level+" L"],["Fill percentage",percent.toFixed(2)+"%"],["Inflow rate",rate+" L/min"],["Estimated time to full",Number.isFinite(minutes)?minutes.toFixed(2)+" min":"Not available"],["Safety threshold",threshold+"%"],["Model","h(t) = min(C, h₀ + rt)"]];
  const csv=body.map(row=>row.map(x=>'"'+x.replaceAll('"','""')+'"').join(",")).join("\n");
  const url=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));const a=document.createElement("a");a.href=url;a.download="aquasense-simulation-report.csv";a.click();URL.revokeObjectURL(url);
 }
 return <main className="shell">
  <aside className="sidebar"><div className="brand"><span className="brand-icon"><Droplets size={22}/></span><span>Aqua<span className="brand-light">Sense</span><small>WATER INTELLIGENCE</small></span></div>
   <div className="workspace-label">WORKSPACE</div>{["Overview","Live simulator","Mathematical model","Scenario analysis"].map((x,i)=><button key={x} onClick={()=>setTab(x)} className={tab===x?"nav active":"nav"}>{[<Gauge key="overview"/>,<Activity key="simulator"/>,<FlaskConical key="math"/>,<Waves key="scenario"/>][i]}{x}</button>)}
   <div className="sidebar-bottom"><div className="status-dot"/><div><b>Simulation engine</b><small>Ready · Model v1.1</small></div></div>
  </aside>
  <section className="main"><header className="topbar"><div><div className="eyebrow">WATER MANAGEMENT / {tab.toUpperCase()}</div><h1>{tab==="Overview"?"System overview":tab}</h1><p>Monitor capacity, model filling behaviour, and prevent overflow.</p></div><div className="top-actions"><span className="mode-pill"><span/> SIMULATION MODE</span><button className="icon-btn" onClick={downloadReport} title="Download report"><ArrowDownToLine size={18}/></button><div className="avatar">HN</div></div></header>
  <div className="content">
   <div className="notice"><Info size={16}/><span><b>Simulation environment</b> — Values are user-controlled assumptions, not live sensor readings.</span></div>
   <div className="metric-grid">
    <article className="metric-card"><div className="metric-head"><span>WATER LEVEL</span><Droplets size={18}/></div><div className="metric-value">{fmt(level)}<small> L</small></div><div className="metric-foot"><span className="metric-accent">{percent.toFixed(1)}%</span> of total capacity</div><div className="mini-track"><i style={{width:percent+"%"}}/></div></article>
    <article className="metric-card"><div className="metric-head"><span>AVAILABLE CAPACITY</span><Waves size={18}/></div><div className="metric-value">{fmt(remaining)}<small> L</small></div><div className="metric-foot">Remaining before tank is full</div><div className="metric-foot strong">Tank size: {fmt(capacity)} L</div></article>
    <article className="metric-card"><div className="metric-head"><span>TIME TO FULL</span><Clock3 size={18}/></div><div className="metric-value">{Number.isFinite(minutes)?fmt(minutes,1):"—"}<small> min</small></div><div className="metric-foot">At constant inflow of {rate} L/min</div><div className="metric-foot strong">{Number.isFinite(minutes)?fmt(minutes/60,2)+" hours":"No inflow"}</div></article>
    <article className="metric-card"><div className="metric-head"><span>SYSTEM STATUS</span><ShieldCheck size={18}/></div><div className="status-value"><span className={percent>=threshold?"warning-dot":"good-dot"}/>{alert}</div><div className="metric-foot">Alert threshold: {threshold}%</div><div className="metric-foot strong">Overflow risk: {percent>=threshold?"Elevated":"Low"}</div></article>
   </div>
   {(tab==="Overview"||tab==="Live simulator")&&<div className="dashboard-grid">
    <section className="panel chart-panel"><div className="panel-heading"><div><span className="section-kicker">PREDICTIVE ANALYTICS</span><h2>Water level projection</h2><p>Expected fill level over the selected time horizon.</p></div><select value={duration} onChange={e=>setDuration(Number(e.target.value))}><option value="30">Next 30 min</option><option value="60">Next 60 min</option><option value="120">Next 2 hours</option><option value="240">Next 4 hours</option></select></div>
     <div className="chart-legend"><span><i/> Projected water level</span><span className="threshold-key"><i/> Safety threshold</span></div>
     <div className="chart-wrap"><div className="y-labels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><svg viewBox="0 0 620 205" role="img" aria-label="Projected water level chart"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#20b8a5" stopOpacity=".22"/><stop offset="100%" stopColor="#20b8a5" stopOpacity="0"/></linearGradient></defs>{[30,67.5,105,142.5,180].map(y=><line key={y} x1="0" x2="600" y1={y} y2={y} stroke="#e8eef1" strokeDasharray="4 5"/>)}<line x1="0" x2="600" y1={180-safeAt/capacity*150} y2={180-safeAt/capacity*150} stroke="#e4a044" strokeDasharray="6 5"/><path d={path+" L 600 180 L 0 180 Z"} fill="url(#fill)"/><path d={path} fill="none" stroke="#159e91" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="0" cy={180-level/capacity*150} r="5" fill="#159e91" stroke="white" strokeWidth="2"/></svg></div><div className="x-labels"><span>Now</span><span>{duration/4} min</span><span>{duration/2} min</span><span>{duration*3/4} min</span><span>{duration} min</span></div>
     <div className="chart-insight"><div className="insight-icon"><Activity size={17}/></div><div><b>Projection insight</b><p>{rate===0?"No water enters the tank, so the level remains constant.":minutes<=duration?"At the current rate, the tank reaches capacity within this projection window.": "At the current rate, the tank is projected to remain below capacity for this time window."}</p></div></div>
    </section>
    <section className="panel controls-panel"><div className="panel-heading"><div><span className="section-kicker">MODEL INPUTS</span><h2>Simulation controls</h2><p>Adjust the operating conditions.</p></div><button className="reset-btn" onClick={()=>{setCapacity(2000);setLevel(840);setRate(24);setThreshold(90);setDuration(60);setRunning(false);setElapsed(0)}}><RotateCcw size={14}/> Reset</button></div>
     <Control label="Tank capacity" value={capacity} unit="L" min={500} max={10000} step={100} onChange={(n)=>{setCapacity(n);setLevel(v=>Math.min(v,n));}} />
     <Control label="Current water level" value={level} unit="L" min={0} max={capacity} step={10} onChange={setLevel}/>
     <Control label="Inflow rate" value={rate} unit="L/min" min={0} max={200} step={1} onChange={setRate}/>
     <Control label="Safety alert threshold" value={threshold} unit="%" min={50} max={99} step={1} onChange={setThreshold}/>
     <div className="control-summary"><div><span>Estimated fill time</span><b>{Number.isFinite(minutes)?fmt(fullTime,1)+" min":"No inflow"}</b></div><div><span>Safe operating volume</span><b>{fmt(safeAt)} L</b></div></div>
     <button className="primary-btn" onClick={()=>setRunning(!running)}>{running?"Pause simulation":"Run simulation"} <Activity size={16}/></button>
     <small className="control-note">Simulation advances one simulated second per real second. The water level rises by inflow rate ÷ 60 litres per tick and stops at tank capacity.</small><div className="elapsed">Elapsed simulation time: <b>{fmt(elapsed)} seconds</b> · {running?"Running":"Paused"}</div>
    </section>
   </div>}
   {tab==="Scenario analysis"&&<section className="panel scenario-panel"><div className="panel-heading"><div><span className="section-kicker">WHAT-IF COMPARISON</span><h2>Fill-time scenarios</h2><p>Compare the effect of changing the constant inflow rate.</p></div></div><div className="table-wrap"><table className="scenario-table"><thead><tr><th>Scenario</th><th>Inflow rate</th><th>Time to full</th><th>Outcome</th></tr></thead><tbody>{[10,24,50,100,150].map((r,i)=>{const t=remaining/r;return <tr key={r}><td>Scenario {i+1}</td><td>{r} L/min</td><td>{fmt(t,1)} min</td><td>{t<=60?"Within 1 hour":t<=240?"Within 4 hours":"More than 4 hours"}</td></tr>})}</tbody></table></div><p className="scenario-note">Tank capacity and current level are held constant. Only the inflow rate changes.</p></section>}
   {(tab==="Overview"||tab==="Mathematical model")&&<section className="panel math-panel"><div className="math-title"><div><span className="section-kicker">REAL ANALYSIS FOUNDATION</span><h2>The mathematics behind the prediction</h2><p>A continuous model connects water inflow to tank capacity.</p></div><span className="math-tag">LINEAR INFLOW MODEL</span></div>
    <div className="equation"><span>h(t)</span><span>=</span><span>min(C, h₀ + rt)</span><small>Water level at time t</small></div>
    <div className="math-cards"><div><b>01 / Continuity</b><p>The function g(t) = h₀ + rt is linear and continuous. The physical model h(t) = min(C, g(t)) is also continuous because the minimum of continuous functions is continuous.</p></div><div><b>02 / Intermediate Value Theorem</b><p>If h₀ is below C and g(T) is at least C, continuity guarantees some c in [0,T] for which g(c) = C.</p></div><div><b>03 / Limit</b><p>As t approaches T = (C − h₀)/r from below, the water level approaches capacity C.</p></div></div>
    <div className="assumption"><Info size={16}/><p><b>Model assumptions:</b> constant inflow rate, fixed tank capacity, no leakage, no outflow, and a level that changes linearly with time. Real installations require sensor calibration and variable-flow modelling.</p></div>
   </section>}
   <footer><span>© 2026 AquaSense · Academic simulation</span><span>Built to demonstrate Real Analysis in practice</span></footer>
  </div></section>
 </main>
}
function Control({label,value,unit,min,max,step,onChange}:{label:string,value:number,unit:string,min:number,max:number,step:number,onChange:(n:number)=>void}){
 return <div className="control"><div className="control-label"><label>{label}</label><b>{fmt(value)} <small>{unit}</small></b></div><input aria-label={label} type="range" min={min} max={max} step={step} value={value} onChange={e=>onChange(clamp(Number(e.target.value),min,max))}/><div className="range-labels"><span>{fmt(min)} {unit}</span><span>{fmt(max)} {unit}</span></div></div>
}