import { useState, useEffect, useRef, useCallback, useMemo } from "react";

const LAT = 58.5, LON = -68.5;

const C = {
  bg:"#020d14", panel:"#061624", panelB:"#081e2e", card:"#333d8c",
  teal:"#00d4d4", tealL:"#40e8e0", tealD:"#006868",
  ice:"#b8e8f0", iceD:"#60a8c0",
  gold:"#e8a020", goldL:"#ffc840",
  red:"#e83020", redL:"#ff6050",
  green:"#20c860", greenL:"#60ff90",
  purple:"#9060e8", purpleL:"#c090ff",
  text:"#d0ecf4", textDim:"#3a7888", textMid:"#70a8bc",
  border:"rgba(0,212,212,0.08)", borderB:"rgba(0,212,212,0.18)",
};

const GROUPS = [
  {id:1, name:"Polar bear",           tl:4.89,b:4e-4,   pb:0.21, qb:6.02,  ee:0.68,catch:3.24e-5, cat:"mammal"},
  {id:2, name:"Killer whale",         tl:4.83,b:1e-4,   pb:0.03, qb:10.37, ee:0.00,catch:0,        cat:"mammal"},
  {id:3, name:"Bowhead whale",        tl:3.29,b:0.0102, pb:0.02, qb:5.815, ee:0.07,catch:0,        cat:"mammal"},
  {id:4, name:"Atlantic walrus",      tl:3.23,b:0.0084, pb:0.09, qb:37.49, ee:0.12,catch:4.3e-5,  cat:"mammal"},
  {id:5, name:"Bearded seal",         tl:3.88,b:0.0454, pb:0.11, qb:16.76, ee:0.21,catch:6.32e-4, cat:"mammal"},
  {id:6, name:"Harbour seal",         tl:3.96,b:0.0023, pb:0.09, qb:21.99, ee:0.06,catch:0,        cat:"mammal"},
  {id:7, name:"Ringed seal",          tl:4.09,b:0.0756, pb:0.08, qb:20.35, ee:0.37,catch:5.65e-4, cat:"mammal"},
  {id:8, name:"Harp seal",            tl:4.09,b:0.001,  pb:0.11, qb:15.15, ee:0.96,catch:2e-5,    cat:"mammal"},
  {id:9, name:"Beluga HB",            tl:3.88,b:0.0491, pb:0.07, qb:19.19, ee:0.14,catch:6e-4,    cat:"mammal"},
  {id:10,name:"Beluga UB",            tl:3.88,b:0.0048, pb:0.07, qb:19.19, ee:0.35,catch:3e-4,    cat:"mammal"},
  {id:11,name:"Eider duck",           tl:3.12,b:0.0038, pb:0.11, qb:168.3, ee:0.20,catch:5.4e-5,  cat:"bird"},
  {id:12,name:"Thick-billed murre",   tl:3.86,b:6e-4,   pb:0.11, qb:182.9, ee:0.61,catch:6e-6,    cat:"bird"},
  {id:13,name:"Guillemot",            tl:3.26,b:0.0082, pb:0.11, qb:210.5, ee:0.04,catch:1.7e-6,  cat:"bird"},
  {id:14,name:"Sea gulls",            tl:3.77,b:0.0016, pb:0.11, qb:174.9, ee:0.06,catch:0,        cat:"bird"},
  {id:15,name:"Other seabirds",       tl:3.77,b:4e-4,   pb:0.11, qb:189.8, ee:0.35,catch:4e-6,    cat:"bird"},
  {id:16,name:"Arctic char",          tl:3.27,b:0.8845, pb:0.12, qb:1.20,  ee:0.95,catch:1.54e-3, cat:"fish"},
  {id:17,name:"Atlantic salmon",      tl:3.44,b:0.0982, pb:0.37, qb:7.14,  ee:0.95,catch:5.8e-4,  cat:"fish"},
  {id:18,name:"Salmoniformes",        tl:3.42,b:0.1283, pb:0.28, qb:1.36,  ee:0.95,catch:4.7e-4,  cat:"fish"},
  {id:19,name:"Gadiformes",           tl:3.29,b:2.1582, pb:0.33, qb:2.04,  ee:0.95,catch:5e-6,    cat:"fish"},
  {id:20,name:"Sculpin/Zoarcids",     tl:3.15,b:0.7397, pb:0.50, qb:3.22,  ee:0.95,catch:0,        cat:"fish"},
  {id:21,name:"Capelin",              tl:3.10,b:2.0855, pb:0.62, qb:3.70,  ee:0.95,catch:0,        cat:"fish"},
  {id:22,name:"Sandlance",            tl:3.13,b:1.9325, pb:0.41, qb:2.95,  ee:0.95,catch:0,        cat:"fish"},
  {id:23,name:"Sharks",               tl:3.98,b:1.66e-5,pb:0.21, qb:1.32,  ee:0.95,catch:0,        cat:"fish"},
  {id:24,name:"Marine fish",          tl:2.93,b:0.9169, pb:0.46, qb:2.92,  ee:0.95,catch:0,        cat:"fish"},
  {id:25,name:"Brackish fish",        tl:3.18,b:0.2295, pb:0.61, qb:3.19,  ee:0.95,catch:0,        cat:"fish"},
  {id:26,name:"Cephalopods",          tl:3.60,b:0.1012, pb:2.58, qb:7.86,  ee:0.95,catch:0,        cat:"invert"},
  {id:27,name:"Crabs",                tl:2.82,b:0.939,  pb:0.97, qb:3.73,  ee:0.54,catch:0,        cat:"invert"},
  {id:28,name:"Lobster",              tl:2.91,b:0.728,  pb:0.38, qb:4.42,  ee:0.42,catch:0,        cat:"invert"},
  {id:29,name:"Shrimps/Pandalus",     tl:2.61,b:1.610,  pb:2.88, qb:17.69, ee:0.38,catch:1.83e-4, cat:"invert"},
  {id:30,name:"Crustaceans",          tl:2.31,b:0.4284, pb:3.60, qb:14.40, ee:0.95,catch:0,        cat:"invert"},
  {id:31,name:"Marine worms",         tl:2.11,b:2.5638, pb:1.39, qb:5.47,  ee:0.95,catch:0,        cat:"benthos"},
  {id:32,name:"Starfish",             tl:2.17,b:5.120,  pb:0.42, qb:1.60,  ee:0.04,catch:0,        cat:"benthos"},
  {id:33,name:"Sea cucumber",         tl:2.17,b:0.1267, pb:0.42, qb:1.60,  ee:0.95,catch:0,        cat:"benthos"},
  {id:34,name:"Urchin",               tl:2.00,b:1.038,  pb:0.42, qb:1.60,  ee:0.28,catch:0,        cat:"benthos"},
  {id:35,name:"Echinoderms",          tl:2.39,b:3.052,  pb:0.45, qb:3.84,  ee:0.95,catch:0,        cat:"benthos"},
  {id:36,name:"Blue mussels",         tl:2.14,b:1.4659, pb:0.59, qb:6.33,  ee:0.95,catch:0,        cat:"benthos"},
  {id:37,name:"Scallops",             tl:2.14,b:0.1500, pb:0.59, qb:6.33,  ee:0.95,catch:0,        cat:"benthos"},
  {id:38,name:"Clams",                tl:2.14,b:0.1000, pb:0.59, qb:6.33,  ee:0.95,catch:0,        cat:"benthos"},
  {id:39,name:"Bivalves",             tl:2.14,b:5.7408, pb:0.57, qb:14.28, ee:0.95,catch:0,        cat:"benthos"},
  {id:40,name:"Other benthos",        tl:2.09,b:4.2954, pb:2.75, qb:11.25, ee:0.95,catch:0,        cat:"benthos"},
  {id:41,name:"MacroZooplankton",     tl:2.53,b:8.5316, pb:1.93, qb:11.00, ee:0.95,catch:0,        cat:"plankton"},
  {id:42,name:"Euphausids",           tl:2.78,b:0.4853, pb:4.65, qb:19.01, ee:0.95,catch:0,        cat:"plankton"},
  {id:43,name:"Copepods",             tl:2.05,b:0.8821, pb:17.5, qb:60.00, ee:0.95,catch:0,        cat:"plankton"},
  {id:44,name:"Mesozooplankton",      tl:2.05,b:0.6083, pb:15.6, qb:52.35, ee:0.95,catch:0,        cat:"plankton"},
  {id:45,name:"Microzooplankton",     tl:2.00,b:1.5947, pb:44.0, qb:142.5, ee:0.95,catch:0,        cat:"plankton"},
  {id:46,name:"Kelp",                 tl:1.00,b:8.000,  pb:7.16, qb:null,  ee:0.08,catch:0,        cat:"primary"},
  {id:47,name:"Phytoplankton",        tl:1.00,b:20.307, pb:136.3,qb:null,  ee:0.10,catch:0,        cat:"primary"},
  {id:48,name:"Ice algae",            tl:1.00,b:3.500,  pb:149.5,qb:null,  ee:0.14,catch:0,        cat:"primary"},
  {id:49,name:"Detritus",             tl:1.00,b:3.499,  pb:null, qb:null,  ee:0.60,catch:0,        cat:"detritus"},
];

const CAT = {
  mammal:"#00d4d4", bird:"#b8e8f0", fish:"#e8a020",
  invert:"#9060e8", benthos:"#30b870", plankton:"#20a8e0",
  primary:"#20c860", detritus:"#806040",
};

const LINKS = [
  [1,7],[1,5],[1,3],[2,7],[2,9],[2,3],[3,41],[3,43],[3,42],
  [4,27],[4,36],[4,34],[5,16],[5,29],[5,43],[5,21],
  [6,16],[6,29],[7,43],[7,21],[7,29],[8,21],[8,43],
  [9,21],[9,22],[9,29],[9,43],[10,21],[10,22],
  [11,29],[11,36],[12,21],[12,22],[12,43],[13,21],[13,29],
  [14,16],[14,21],[15,21],[15,43],[16,43],[16,44],[16,21],
  [17,21],[17,43],[18,16],[18,43],[19,43],[19,41],[20,43],[20,29],
  [21,43],[21,44],[22,43],[23,16],[23,21],[24,21],[24,43],
  [25,16],[26,43],[26,41],[27,40],[27,31],[28,36],[28,31],
  [29,47],[29,43],[30,40],[30,31],[31,47],[32,36],[32,31],
  [33,47],[34,46],[35,40],[36,47],[37,47],[38,47],[39,47],
  [40,47],[40,48],[41,47],[41,48],[42,47],[42,48],[43,47],[43,48],
  [44,47],[44,48],[45,47],[45,48],
];

const CLIM = {
  1:{sst:-1.6,ice:92,rad:18,sal:31.0,chl:0.15},2:{sst:-1.7,ice:95,rad:32,sal:31.2,chl:0.12},
  3:{sst:-1.5,ice:90,rad:80,sal:31.0,chl:0.18},4:{sst:-0.8,ice:75,rad:150,sal:30.5,chl:0.45},
  5:{sst:0.5,ice:40,rad:220,sal:29.8,chl:2.10},6:{sst:3.2,ice:10,rad:280,sal:28.5,chl:3.80},
  7:{sst:6.8,ice:2,rad:260,sal:27.0,chl:2.20},8:{sst:7.4,ice:1,rad:210,sal:27.2,chl:1.80},
  9:{sst:4.5,ice:5,rad:140,sal:28.8,chl:1.20},10:{sst:1.0,ice:30,rad:70,sal:30.0,chl:0.60},
  11:{sst:-0.5,ice:65,rad:28,sal:30.8,chl:0.25},12:{sst:-1.4,ice:85,rad:12,sal:31.0,chl:0.14},
};

const SENS = {
  mammal:[-0.03,0.05,-0.003,-0.005,0.010], bird:[-0.015,0.02,-0.004,-0.003,0.012],
  fish:[0.035,-0.025,0.015,0.018,0.028], invert:[0.018,-0.012,0.010,-0.025,0.032],
  benthos:[-0.012,0.006,0.005,-0.018,0.020], plankton:[0.045,-0.030,0.045,-0.010,0.090],
  primary:[0.060,-0.040,0.060,0.003,0.130], detritus:[0.010,0.006,0.003,0.002,0.018],
};

const TOL = {
  "Ringed seal":{sst:[-1.8,2,-2,8],ice:[30,100,5,100],sal:[25,34,18,36]},
  "Beluga HB":{sst:[-1.5,8,-2,15],ice:[0,60,0,90],sal:[20,34,10,36]},
  "Arctic char":{sst:[0,14,-1,18],ice:[0,70,0,100],sal:[0,15,0,25]},
  "Capelin":{sst:[-1,6,-2,10],ice:[0,50,0,90],sal:[28,34,22,36]},
  "Shrimps/Pandalus":{sst:[-1,4,-2,8],ice:[0,70,0,100],sal:[30,35,25,36]},
  "Phytoplankton":{sst:[-1,12,-2,20],ice:[0,40,0,80],sal:[20,34,10,36]},
  "Ice algae":{sst:[-2,0,-2,2],ice:[50,100,20,100],sal:[28,35,20,36]},
  "Copepods":{sst:[-1,10,-2,15],ice:[0,60,0,90],sal:[22,34,15,36]},
  "Polar bear":{sst:[-2,0,-2,5],ice:[60,100,20,100],sal:[30,34,25,35]},
  "Blue mussels":{sst:[0,18,-1,24],ice:[0,30,0,60],sal:[20,34,15,36]},
};

function rcpForcing(year, scenario) {
  const t = (year - 2024) / 76;
  const rcps = {
    baseline:{sst:0,ice:0,pp:0},rcp26:{sst:0.8,ice:-0.25,pp:0.15},
    rcp45:{sst:1.8,ice:-0.50,pp:0.25},rcp85:{sst:4.2,ice:-0.85,pp:0.40},
  };
  const r = rcps[scenario]||rcps.baseline;
  const ramp = t*t*(3-2*t);
  return {sst:r.sst*ramp,ice:r.ice*ramp,pp:r.pp*ramp};
}

function runEcosim2100(baseEnv, scenario) {
  const n = GROUPS.length;
  let B = GROUPS.map(g=>g.b);
  const records = [];
  const START_YEAR=2024,END_YEAR=2101,DT=0.1;
  const STEPS=Math.round((END_YEAR-START_YEAR)/DT);
  const RECORD_EVERY=Math.round(1/DT);
  const BASELINES={sst:-0.5,ice:65,rad:130,sal:30,chl:1.5};
  const RANGES={sst:8,ice:100,rad:280,sal:20,chl:6};
  records.push({year:2024,B:[...B]});
  for(let step=1;step<=STEPS;step++){
    const year=START_YEAR+step*DT;
    const forcing=rcpForcing(year,scenario);
    const envVec=[
      (baseEnv.sst+forcing.sst-BASELINES.sst)/RANGES.sst,
      (baseEnv.ice+forcing.ice*RANGES.ice-BASELINES.ice)/RANGES.ice,
      (baseEnv.rad-BASELINES.rad)/RANGES.rad,
      (baseEnv.sal-BASELINES.sal)/RANGES.sal,
      (baseEnv.chl*(1+forcing.pp)-BASELINES.chl)/RANGES.chl,
    ];
    const newB=B.map((b,i)=>{
      const g=GROUPS[i];
      if(!g.pb||b<=0) return b;
      const s=SENS[g.cat]||SENS.plankton;
      let force=1.0;
      envVec.forEach((dev,j)=>{force*=(1+s[j]*dev*12);});
      force=Math.max(0.08,Math.min(8.0,force));
      const P=g.pb*b*force;
      const cons=P*Math.min(0.98,g.ee);
      const fishM=g.catch>0?g.catch*0.4:0;
      return Math.max(1e-10,b+(P-cons-fishM*b)*DT);
    });
    B=newB;
    if(step%RECORD_EVERY===0) records.push({year:Math.round(START_YEAR+step*DT),B:[...B]});
  }
  return records;
}

function FoodWebCanvas({biomass,hoveredId,setHoveredId}){
  const canvasRef=useRef(null);
  const animRef=useRef(null);
  const angleRef=useRef(0);
  const particlesRef=useRef([]);

  const nodes=useMemo(()=>{
    const rings={"5":GROUPS.filter(g=>g.tl>=4.5),"4":GROUPS.filter(g=>g.tl>=3.5&&g.tl<4.5),
      "3":GROUPS.filter(g=>g.tl>=2.7&&g.tl<3.5),"2":GROUPS.filter(g=>g.tl>=1.8&&g.tl<2.7),
      "1":GROUPS.filter(g=>g.tl<1.8)};
    const radii={"5":28,"4":80,"3":145,"2":210,"1":260};
    const positions={};
    Object.entries(rings).forEach(([level,grps])=>{
      const r=radii[level];
      grps.forEach((g,i)=>{
        const angle=(2*Math.PI*i)/grps.length;
        positions[g.id]={r,angle,g};
      });
    });
    return positions;
  },[]);

  useEffect(()=>{
    const canvas=canvasRef.current; if(!canvas) return;
    const ctx=canvas.getContext("2d");
    const W=canvas.width,H=canvas.height;
    const cx=W/2,cy=H/2;
    if(particlesRef.current.length===0){
      LINKS.forEach(([from,to])=>{
        for(let k=0;k<2;k++) particlesRef.current.push({from,to,t:Math.random(),speed:0.002+Math.random()*0.003});
      });
    }
    function getPos(id,rot){
      const n=nodes[id]; if(!n) return{x:cx,y:cy};
      const a=n.angle+rot;
      return{x:cx+n.r*Math.cos(a),y:cy+n.r*Math.sin(a)};
    }
    function nodeRadius(g,bMap){
      const b=bMap?.[g.id]??g.b;
      return Math.max(4,Math.min(22,Math.sqrt(b)*9));
    }
    function draw(ts){
      angleRef.current+=0.0008;
      const rot=angleRef.current;
      ctx.clearRect(0,0,W,H);
      [260,210,145,80,28].forEach((r,i)=>{
        ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2);
        ctx.strokeStyle=`rgba(0,212,212,${0.03+i*0.005})`; ctx.lineWidth=1;
        ctx.setLineDash([3,12]); ctx.stroke(); ctx.setLineDash([]);
        const labels=["TL V","TL IV","TL III","TL II","TL I"];
        ctx.fillStyle=`rgba(0,212,212,0.18)`; ctx.font="9px 'Courier New',monospace";
        ctx.fillText(labels[i],cx+r+4,cy);
      });
      LINKS.forEach(([from,to])=>{
        const pf=getPos(from,rot),pt=getPos(to,rot);
        const isHov=hoveredId===from||hoveredId===to;
        ctx.beginPath(); ctx.moveTo(pf.x,pf.y); ctx.lineTo(pt.x,pt.y);
        ctx.strokeStyle=isHov?`rgba(0,212,212,0.55)`:`rgba(0,212,212,0.055)`;
        ctx.lineWidth=isHov?1.5:0.6; ctx.stroke();
      });
      particlesRef.current.forEach(p=>{
        p.t+=p.speed; if(p.t>1) p.t-=1;
        const pf=getPos(p.from,rot),pt=getPos(p.to,rot);
        const x=pf.x+(pt.x-pf.x)*p.t,y=pf.y+(pt.y-pf.y)*p.t;
        ctx.beginPath(); ctx.arc(x,y,1.2,0,Math.PI*2);
        ctx.fillStyle=`rgba(0,212,212,0.5)`; ctx.fill();
      });
      Object.values(nodes).forEach(({r:ring,angle,g})=>{
        const a=angle+rot;
        const x=cx+ring*Math.cos(a),y=cy+ring*Math.sin(a);
        const nr=nodeRadius(g,biomass);
        const isHov=hoveredId===g.id;
        const isHarvested=g.catch>0;
        const col=CAT[g.cat];
        if(isHarvested){
          const pulse=(Math.sin(ts/600+g.id)*0.5+0.5);
          ctx.beginPath(); ctx.arc(x,y,nr+4+pulse*3,0,Math.PI*2);
          ctx.strokeStyle=`rgba(232,160,32,${0.15+pulse*0.15})`; ctx.lineWidth=1; ctx.stroke();
        }
        if(isHov){
          const grad=ctx.createRadialGradient(x,y,0,x,y,nr+12);
          grad.addColorStop(0,`${col}88`); grad.addColorStop(1,"transparent");
          ctx.beginPath(); ctx.arc(x,y,nr+12,0,Math.PI*2); ctx.fillStyle=grad; ctx.fill();
        }
        const grad2=ctx.createRadialGradient(x-nr*0.3,y-nr*0.3,0,x,y,nr);
        grad2.addColorStop(0,col+"ff"); grad2.addColorStop(1,col+"88");
        ctx.beginPath(); ctx.arc(x,y,nr,0,Math.PI*2); ctx.fillStyle=grad2; ctx.fill();
        ctx.strokeStyle=isHov?"#ffffff":isHarvested?"#e8a020":col+"44";
        ctx.lineWidth=isHov?2:isHarvested?1.5:0.5; ctx.stroke();
        if(isHov||nr>13){
          ctx.fillStyle=isHov?"#ffffff":`${col}cc`;
          ctx.font=`${isHov?11:8}px 'Courier New',monospace`;
          ctx.textAlign="center";
          const label=g.name.length>12?g.name.slice(0,11)+"…":g.name;
          ctx.fillText(label,x,y-nr-5);
        }
      });
      ctx.textAlign="center"; ctx.fillStyle=`rgba(0,212,212,0.4)`;
      ctx.font="bold 11px 'Courier New',monospace"; ctx.fillText("UNGAVA BAY",cx,cy-6);
      ctx.font="9px 'Courier New',monospace"; ctx.fillStyle=`rgba(0,212,212,0.25)`;
      ctx.fillText("FOOD WEB",cx,cy+8);
      animRef.current=requestAnimationFrame(draw);
    }
    animRef.current=requestAnimationFrame(draw);
    return()=>cancelAnimationFrame(animRef.current);
  },[nodes,hoveredId,biomass]);

  const handleMouseMove=useCallback(e=>{
    const canvas=canvasRef.current; if(!canvas) return;
    const rect=canvas.getBoundingClientRect();
    const mx=(e.clientX-rect.left)*(canvas.width/rect.width);
    const my=(e.clientY-rect.top)*(canvas.height/rect.height);
    const cx=canvas.width/2,cy=canvas.height/2;
    const rot=angleRef.current;
    let found=null;
    Object.values(nodes).forEach(({r,angle,g})=>{
      const a=angle+rot;
      const nx=cx+r*Math.cos(a),ny=cy+r*Math.sin(a);
      const nr=Math.max(4,Math.min(22,Math.sqrt(g.b)*9));
      if(Math.hypot(mx-nx,my-ny)<nr+6) found=g.id;
    });
    setHoveredId(found);
  },[nodes,setHoveredId]);

  return(
    <canvas ref={canvasRef} width={540} height={540}
      style={{display:"block",cursor:"crosshair",borderRadius:12,
        background:"radial-gradient(ellipse at center,#061624 0%,#020d14 100%)",maxWidth:"100%"}}
      onMouseMove={handleMouseMove} onMouseLeave={()=>setHoveredId(null)}/>
  );
}

function MiniChart({series,colors,W=500,H=200}){
  if(!series?.length||!series[0]?.length) return null;
  const allV=series.flat().filter(v=>v>0&&isFinite(v));
  if(!allV.length) return null;
  const mn=Math.min(...allV)*0.85,mx=Math.max(...allV)*1.15,rng=mx-mn||1;
  const n=series[0].length;
  const tx=i=>52+(i/(n-1))*(W-60);
  const ty=v=>10+(1-(v-mn)/rng)*(H-28);
  return(
    <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{overflow:"visible",display:"block"}}>
      {[0,0.25,0.5,0.75,1].map(f=>{
        const y=ty(mn+f*rng);
        return(<g key={f}>
          <line x1={52} y1={y} x2={W-8} y2={y} stroke="rgba(0,212,212,0.06)" strokeDasharray="2,6"/>
          <text x={48} y={y+3} textAnchor="end" fill="#3a7888" fontSize={8} fontFamily="Courier New,monospace">
            {(mn+f*rng)<0.01?(mn+f*rng).toExponential(1):(mn+f*rng).toFixed(3)}
          </text>
        </g>);
      })}
      {[2024,2040,2060,2080,2100].map(yr=>{
        const i=yr-2024; if(i<0||i>=n) return null;
        return <text key={yr} x={tx(i)} y={H-4} textAnchor="middle" fill="#3a7888" fontSize={8} fontFamily="Courier New,monospace">{yr}</text>;
      })}
      {series.map((s,si)=>{
        const pts=s.map((v,i)=>`${tx(i)},${ty(v)}`).join(" ");
        const col=colors[si]||C.teal;
        return<g key={si}>
          <polyline points={pts} fill="none" stroke={col} strokeWidth={1.8} opacity={0.88}/>
          {s.length>0&&<circle cx={tx(s.length-1)} cy={ty(s[s.length-1])} r={3} fill={col}/>}
        </g>;
      })}
    </svg>
  );
}

function TolBar({val,range,unit,label}){
  if(!range||val===null||val===undefined) return null;
  const [oMin,oMax,lMin,lMax]=range;
  const inOpt=val>=oMin&&val<=oMax,inLet=val>=lMin&&val<=lMax;
  const col=!inLet?C.red:!inOpt?C.gold:C.teal;
  const pct=Math.max(0,Math.min(100,((val-lMin)/(lMax-lMin))*100));
  const oL=((oMin-lMin)/(lMax-lMin))*100,oR=((oMax-lMin)/(lMax-lMin))*100;
  return(
    <div style={{marginBottom:5}}>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:2}}>
        <span style={{color:C.textDim}}>{label}</span>
        <span style={{color:col,fontFamily:"Courier New,monospace",fontWeight:700}}>
          {val?.toFixed(1)}{unit} <span style={{color:C.textDim,fontWeight:400}}>[{oMin}–{oMax}]</span>
        </span>
      </div>
      <div style={{height:5,background:"rgba(255,255,255,0.05)",borderRadius:3,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:0,left:`${oL}%`,width:`${oR-oL}%`,height:"100%",background:`${col}25`}}/>
        <div style={{position:"absolute",top:0,left:`${pct}%`,width:3,height:"100%",background:col,transform:"translateX(-50%)",borderRadius:2}}/>
      </div>
    </div>
  );
}

export default function App(){
  const [tab,setTab]=useState("foodweb");
  const [hoveredId,setHoveredId]=useState(null);
  const [scenario,setScenario]=useState("rcp45");
  const [simResult,setSimResult]=useState(null);
  const [simRunning,setSimRunning]=useState(false);
  const [selectedGroups,setSelectedGroups]=useState([7,9,16,21,43,47,48]);
  const [simYear,setSimYear]=useState(2024);
  const [playing,setPlaying]=useState(false);
  const playRef=useRef(null);

  const month=new Date().getMonth()+1;
  const clim=CLIM[month];
  const env=useMemo(()=>({sst:clim.sst,ice:clim.ice,rad:clim.rad,sal:clim.sal,chl:clim.chl}),[clim]);

  const currentBiomass=useMemo(()=>{
    if(!simResult) return null;
    const idx=Math.max(0,simYear-2024);
    const rec=simResult[Math.min(idx,simResult.length-1)];
    if(!rec) return null;
    const m={};
    GROUPS.forEach((g,i)=>{m[g.id]=rec.B[i];});
    return m;
  },[simResult,simYear]);

  const alerts=useMemo(()=>{
    const a=[];
    Object.entries(TOL).forEach(([sp,tol])=>{
      let scores=[];
      if(tol.sst&&env.sst!==null){const[oMn,oMx,lMn,lMx]=tol.sst;scores.push(env.sst<lMn||env.sst>lMx?0:env.sst<oMn||env.sst>oMx?0.5:1);}
      if(tol.ice&&env.ice!==null){const[oMn,oMx,lMn,lMx]=tol.ice;scores.push(env.ice<lMn||env.ice>lMx?0:env.ice<oMn||env.ice>oMx?0.5:1);}
      if(scores.length){const sc=scores.reduce((a,b)=>a+b,0)/scores.length;if(sc<0.8) a.push({sp,sc});}
    });
    return a.sort((a,b)=>a.sc-b.sc);
  },[env]);

  const runSim=useCallback(()=>{
    setSimRunning(true);
    setTimeout(()=>{
      const res=runEcosim2100(env,scenario);
      setSimResult(res); setSimYear(2024); setSimRunning(false);
    },40);
  },[env,scenario]);

  useEffect(()=>{runSim();},[scenario]);

  useEffect(()=>{
    if(playing){
      playRef.current=setInterval(()=>{
        setSimYear(y=>{if(y>=2100){setPlaying(false);return 2100;}return y+1;});
      },80);
    } else clearInterval(playRef.current);
    return()=>clearInterval(playRef.current);
  },[playing]);

  const chartSeries=useMemo(()=>{
    if(!simResult?.length) return[];
    return selectedGroups.map(gid=>{
      const idx=GROUPS.findIndex(g=>g.id===gid);
      return simResult.map(rec=>rec.B[idx]);
    });
  },[simResult,selectedGroups]);

  const hoverGroup=hoveredId?GROUPS.find(g=>g.id===hoveredId):null;
  const hoverTol=hoverGroup?TOL[hoverGroup.name]:null;
  const hoverBio=currentBiomass?.[hoveredId];

  const SCENARIOS=[
    {id:"baseline",label:"Baseline",color:C.textDim},
    {id:"rcp26",label:"RCP 2.6",color:C.green},
    {id:"rcp45",label:"RCP 4.5",color:C.gold},
    {id:"rcp85",label:"RCP 8.5",color:C.red},
  ];

  const tabs=[
    {id:"foodweb",icon:"🕸",label:"Food Web"},
    {id:"ecosim",icon:"📈",label:"Ecosim 2100"},
    {id:"tolerance",icon:"🧬",label:"Tolerance"},
    {id:"params",icon:"📋",label:"Parameters"},
  ];

  return(
    <div style={{background:C.bg,minHeight:"100vh",color:C.text,fontFamily:"'Courier New',Courier,monospace",display:"flex",flexDirection:"column"}}>
      {/* HEADER */}
      <header style={{background:`linear-gradient(90deg,${C.panel},#081e2e)`,borderBottom:`1px solid ${C.teal}33`,padding:"8px 14px",display:"flex",alignItems:"center",gap:10,position:"sticky",top:0,zIndex:200,boxShadow:`0 2px 30px rgba(0,0,0,0.6)`,flexWrap:"wrap"}}>
        <div style={{fontSize:20,width:32,height:32,borderRadius:8,background:`radial-gradient(${C.teal}55,transparent)`,display:"flex",alignItems:"center",justifyContent:"center",border:`1px solid ${C.teal}55`,flexShrink:0}}>🌊</div>
        <div>
          <div style={{fontSize:13,fontWeight:900,color:C.tealL,letterSpacing:"3px",textTransform:"uppercase"}}>ECO-UNGAVA</div>
          <div style={{fontSize:8,color:C.tealD,letterSpacing:"1.5px"}}>ECOPATH · ECOSIM → 2100 · 58.5°N 68.5°W</div>
        </div>
        {alerts.length>0&&(
          <div style={{display:"flex",gap:5,marginLeft:6,background:`${C.red}11`,border:`1px solid ${C.red}44`,borderRadius:6,padding:"3px 10px",alignItems:"center"}}>
            <span style={{fontSize:9,color:C.red,fontWeight:700}}>⚠</span>
            {alerts.slice(0,3).map(a=>(
              <span key={a.sp} style={{fontSize:8,color:a.sc<0.3?C.red:C.gold,padding:"1px 5px",borderRadius:3,background:a.sc<0.3?`${C.red}22`:`${C.gold}15`}}>{a.sp} {(a.sc*100).toFixed(0)}%</span>
            ))}
          </div>
        )}
        <div style={{marginLeft:"auto",fontSize:8,color:C.textDim}}>Climatologie · {new Date().toLocaleDateString("fr-CA")}</div>
      </header>

      {/* TAB BAR */}
      <div style={{background:C.panel,borderBottom:`1px solid ${C.border}`,display:"flex",padding:"5px 10px",gap:2,overflowX:"auto"}}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"5px 12px",borderRadius:6,border:"none",cursor:"pointer",fontSize:10,fontFamily:"inherit",letterSpacing:"0.5px",background:tab===t.id?`rgba(0,212,212,0.15)`:"transparent",color:tab===t.id?C.tealL:C.textDim,borderBottom:tab===t.id?`2px solid ${C.teal}`:"2px solid transparent",fontWeight:tab===t.id?700:400,transition:"all 0.15s",whiteSpace:"nowrap"}}>
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* FOOD WEB */}
      {tab==="foodweb"&&(
        <div style={{display:"flex",flexWrap:"wrap",flex:1,overflow:"hidden"}}>
          <div style={{padding:"12px",background:"#020d14",display:"flex",flexDirection:"column",alignItems:"center",gap:8,minWidth:300}}>
            <div style={{fontSize:9,color:C.tealD,letterSpacing:"1px",textTransform:"uppercase",textAlign:"center"}}>
              Réseau trophique · {LINKS.length} liens · 49 groupes
            </div>
            <FoodWebCanvas biomass={currentBiomass} hoveredId={hoveredId} setHoveredId={setHoveredId}/>
            <div style={{display:"flex",flexWrap:"wrap",gap:6,justifyContent:"center"}}>
              {Object.entries(CAT).map(([cat,col])=>(
                <div key={cat} style={{display:"flex",alignItems:"center",gap:3}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:col}}/>
                  <span style={{fontSize:8,color:C.textDim,textTransform:"uppercase"}}>{cat}</span>
                </div>
              ))}
              <span style={{fontSize:8,color:C.gold}}> ◯ = pêché</span>
            </div>
          </div>

          <div style={{padding:"14px",overflowY:"auto",background:C.panelB,flex:1,minWidth:260}}>
            {/* Timeline */}
            <div style={{background:C.card,borderRadius:10,padding:"12px",border:`1px solid ${C.border}`,marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <span style={{fontSize:10,color:C.tealL,fontWeight:700}}>TIMELINE ECOSIM</span>
                <span style={{fontSize:16,fontWeight:900,color:C.gold,fontFamily:"Courier New,monospace"}}>{simYear}</span>
              </div>
              <div style={{display:"flex",gap:4,marginBottom:8,flexWrap:"wrap"}}>
                {SCENARIOS.map(s=>(
                  <button key={s.id} onClick={()=>setScenario(s.id)} style={{padding:"3px 8px",borderRadius:5,fontSize:9,cursor:"pointer",fontFamily:"inherit",background:scenario===s.id?`${s.color}22`:"rgba(255,255,255,0.03)",border:`1px solid ${scenario===s.id?s.color+"88":C.border}`,color:scenario===s.id?s.color:C.textDim,fontWeight:scenario===s.id?700:400}}>{s.label}</button>
                ))}
              </div>
              <input type="range" min={2024} max={2100} value={simYear} onChange={e=>setSimYear(+e.target.value)} style={{width:"100%",accentColor:C.gold,marginBottom:4}}/>
              <div style={{display:"flex",justifyContent:"space-between",fontSize:8,color:C.textDim}}>
                <span>2024</span><span>2050</span><span>2075</span><span>2100</span>
              </div>
              <div style={{display:"flex",gap:6,marginTop:8}}>
                <button onClick={()=>{setSimYear(2024);setPlaying(true);}} style={{flex:1,padding:"5px",borderRadius:6,background:`linear-gradient(135deg,${C.teal}22,${C.teal}44)`,border:`1px solid ${C.teal}66`,color:C.tealL,fontSize:9,cursor:"pointer",fontFamily:"inherit"}}>▶ Jouer</button>
                <button onClick={()=>setPlaying(false)} style={{padding:"5px 10px",borderRadius:6,background:"rgba(255,255,255,0.04)",border:`1px solid ${C.border}`,color:C.textDim,fontSize:9,cursor:"pointer",fontFamily:"inherit"}}>■</button>
                <button onClick={runSim} disabled={simRunning} style={{padding:"5px 10px",borderRadius:6,background:simRunning?"rgba(255,255,255,0.03)":`${C.gold}22`,border:`1px solid ${simRunning?C.border:C.gold+"66"}`,color:simRunning?C.textDim:C.gold,fontSize:9,cursor:simRunning?"wait":"pointer",fontFamily:"inherit"}}>{simRunning?"…":"⟳"}</button>
              </div>
            </div>

            {/* Hover info */}
            {hoverGroup?(
              <div style={{background:C.card,borderRadius:10,padding:"12px",border:`1px solid ${CAT[hoverGroup.cat]}44`,borderTop:`3px solid ${CAT[hoverGroup.cat]}`}}>
                <div style={{fontSize:12,fontWeight:700,color:C.text,marginBottom:3}}>{hoverGroup.name}</div>
                <div style={{fontSize:9,color:CAT[hoverGroup.cat],textTransform:"uppercase",letterSpacing:"1px",marginBottom:10}}>{hoverGroup.cat} · TL {hoverGroup.tl.toFixed(2)}</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:10}}>
                  {[
                    {label:"Biomasse base",val:hoverGroup.b.toExponential(3),unit:"t/km²",col:C.teal},
                    {label:`Biomasse ${simYear}`,val:hoverBio?hoverBio.toExponential(3):"—",unit:"t/km²",col:C.gold},
                    {label:"P/B",val:hoverGroup.pb?.toFixed(3)??"—",unit:"/yr",col:C.textMid},
                    {label:"EE",val:hoverGroup.ee.toFixed(2),unit:"",col:hoverGroup.ee>0.9?C.red:C.textMid},
                  ].map(f=>(
                    <div key={f.label} style={{background:"rgba(255,255,255,0.03)",borderRadius:6,padding:"6px 8px"}}>
                      <div style={{fontSize:8,color:C.textDim}}>{f.label}</div>
                      <div style={{fontSize:11,color:f.col,fontFamily:"Courier New,monospace",fontWeight:700}}>{f.val}<span style={{fontSize:8,opacity:0.7}}> {f.unit}</span></div>
                    </div>
                  ))}
                </div>
                {hoverBio&&(()=>{
                  const ch=((hoverBio-hoverGroup.b)/hoverGroup.b)*100;
                  return(
                    <div style={{display:"flex",alignItems:"center",gap:8,background:ch>5?`${C.green}12`:ch<-5?`${C.red}12`:"rgba(255,255,255,0.04)",borderRadius:6,padding:"6px 10px",marginBottom:10}}>
                      <span style={{fontSize:11,fontWeight:900,color:ch>5?C.green:ch<-5?C.red:C.textDim}}>{ch>0?"▲":"▼"}{Math.abs(ch).toFixed(1)}%</span>
                      <span style={{fontSize:9,color:C.textDim}}>vs baseline 2024</span>
                    </div>
                  );
                })()}
                {hoverTol&&(
                  <div>
                    <div style={{fontSize:9,color:C.textDim,marginBottom:5,textTransform:"uppercase",letterSpacing:"1px"}}>Tolérance vs conditions actuelles</div>
                    <TolBar val={env.sst} range={hoverTol.sst} unit="°C" label="SST"/>
                    <TolBar val={env.ice} range={hoverTol.ice} unit="%" label="Glace de mer"/>
                    <TolBar val={env.sal} range={hoverTol.sal} unit="psu" label="Salinité"/>
                  </div>
                )}
              </div>
            ):(
              <div style={{background:C.card,borderRadius:10,padding:"18px",border:`1px solid ${C.border}`,textAlign:"center"}}>
                <div style={{fontSize:11,color:C.tealD,marginBottom:6}}>Survolez un nœud du réseau alimentaire</div>
                <div style={{fontSize:9,color:C.textDim}}>pour inspecter les paramètres,<br/>trajectoire de biomasse et tolérance</div>
                <div style={{marginTop:12,display:"flex",flexWrap:"wrap",gap:5,justifyContent:"center"}}>
                  {[{l:"SST",v:env.sst?.toFixed(1),u:"°C",c:C.red},{l:"Glace",v:env.ice?.toFixed(0),u:"%",c:C.ice},{l:"Chl-a",v:env.chl?.toFixed(2),u:"mg/m³",c:C.green},{l:"PAR",v:env.rad?.toFixed(0),u:"W/m²",c:C.gold}].map(d=>(
                    <div key={d.l} style={{background:"rgba(255,255,255,0.03)",borderRadius:5,padding:"5px 8px",border:`1px solid ${d.c}33`}}>
                      <div style={{fontSize:8,color:C.textDim}}>{d.l}</div>
                      <div style={{fontSize:11,color:d.c,fontFamily:"Courier New,monospace",fontWeight:700}}>{d.v}{d.u}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {currentBiomass&&simYear>2024&&(
              <div style={{marginTop:12}}>
                <div style={{fontSize:9,color:C.textDim,marginBottom:6,textTransform:"uppercase",letterSpacing:"1px"}}>Changements en {simYear} ({scenario.toUpperCase()})</div>
                {GROUPS.map(g=>({g,ch:((currentBiomass[g.id]-g.b)/g.b)*100})).sort((a,b)=>Math.abs(b.ch)-Math.abs(a.ch)).slice(0,8).map(({g,ch})=>(
                  <div key={g.id} style={{display:"flex",alignItems:"center",gap:6,padding:"3px 0",borderBottom:`1px solid ${C.border}`}}>
                    <div style={{width:6,height:6,borderRadius:"50%",background:CAT[g.cat],flexShrink:0}}/>
                    <span style={{fontSize:9,color:C.text,flex:1}}>{g.name}</span>
                    <span style={{fontSize:9,fontWeight:700,fontFamily:"Courier New,monospace",color:ch>5?C.green:ch<-5?C.red:C.textDim}}>{ch>0?"+":""}{ch.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ECOSIM 2100 */}
      {tab==="ecosim"&&(
        <div style={{padding:"16px",overflowY:"auto"}}>
          <div style={{display:"flex",gap:10,marginBottom:16,alignItems:"center",flexWrap:"wrap"}}>
            <div style={{fontSize:12,fontWeight:700,color:C.tealL}}>Projection Ecosim 2024→2100</div>
            {SCENARIOS.map(s=>(
              <button key={s.id} onClick={()=>setScenario(s.id)} style={{padding:"4px 12px",borderRadius:7,fontSize:10,cursor:"pointer",fontFamily:"inherit",background:scenario===s.id?`${s.color}22`:"rgba(255,255,255,0.03)",border:`1px solid ${scenario===s.id?s.color+"88":C.border}`,color:scenario===s.id?s.color:C.textDim,fontWeight:scenario===s.id?700:400}}>{s.label}</button>
            ))}
            <button onClick={runSim} disabled={simRunning} style={{padding:"5px 16px",borderRadius:7,border:"none",fontSize:10,fontWeight:700,background:simRunning?"rgba(255,255,255,0.04)":`linear-gradient(90deg,${C.teal},${C.tealL})`,color:simRunning?C.textDim:"#000",cursor:simRunning?"wait":"pointer",fontFamily:"inherit"}}>{simRunning?"CALCUL…":"▶ LANCER"}</button>
          </div>

          <div style={{background:C.card,borderRadius:10,padding:"10px 12px",border:`1px solid ${C.border}`,marginBottom:14}}>
            <div style={{fontSize:9,color:C.textDim,marginBottom:6,textTransform:"uppercase",letterSpacing:"1px"}}>Groupes à suivre (cliquer pour sélectionner)</div>
            <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
              {GROUPS.map(g=>{
                const sel=selectedGroups.includes(g.id);
                return(
                  <button key={g.id} onClick={()=>setSelectedGroups(p=>sel?p.filter(x=>x!==g.id):[...p,g.id])} style={{padding:"2px 7px",borderRadius:4,fontSize:8,cursor:"pointer",fontFamily:"inherit",background:sel?`${CAT[g.cat]}22`:"rgba(255,255,255,0.02)",border:`1px solid ${sel?CAT[g.cat]+"66":C.border}`,color:sel?CAT[g.cat]:C.textDim}}>{g.name}</button>
                );
              })}
            </div>
          </div>

          {chartSeries.length>0&&(
            <div style={{background:C.card,borderRadius:12,padding:"14px",border:`1px solid ${C.border}`,marginBottom:14}}>
              <div style={{fontSize:10,fontWeight:700,color:C.tealL,marginBottom:8}}>Trajectoires de biomasse 2024–2100 · {scenario.toUpperCase()}</div>
              <MiniChart series={chartSeries} colors={selectedGroups.map(id=>CAT[GROUPS.find(g=>g.id===id)?.cat]||C.teal)} H={220}/>
              <div style={{display:"flex",flexWrap:"wrap",gap:8,marginTop:8}}>
                {selectedGroups.map(id=>{
                  const g=GROUPS.find(x=>x.id===id); if(!g) return null;
                  const col=CAT[g.cat];
                  const finalB=simResult?.[simResult.length-1]?.B[GROUPS.indexOf(g)];
                  const ch=finalB?((finalB-g.b)/g.b)*100:null;
                  return(
                    <div key={id} style={{display:"flex",alignItems:"center",gap:4}}>
                      <div style={{width:16,height:2,background:col,borderRadius:1}}/>
                      <span style={{fontSize:8,color:C.textDim}}>{g.name}</span>
                      {ch!==null&&<span style={{fontSize:8,color:ch>5?C.green:ch<-5?C.red:C.textDim,fontFamily:"Courier New,monospace"}}>{ch>0?"+":""}{ch.toFixed(0)}%</span>}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {simResult&&(
            <div style={{background:C.card,borderRadius:12,padding:"14px",border:`1px solid ${C.border}`}}>
              <div style={{fontSize:10,fontWeight:700,color:C.tealL,marginBottom:10}}>État final 2100 — {scenario.toUpperCase()} · Tous groupes</div>
              <div style={{overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:9}}>
                  <thead>
                    <tr style={{background:"rgba(0,212,212,0.08)"}}>
                      {["Groupe","Cat","TL","B base","B 2100","Δ%","Statut"].map(h=>(
                        <th key={h} style={{padding:"5px 7px",color:C.teal,fontWeight:700,textAlign:"left",borderBottom:`1px solid ${C.tealD}44`,whiteSpace:"nowrap"}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {GROUPS.map((g,i)=>{
                      const finalB=simResult[simResult.length-1]?.B[i];
                      const ch=finalB?((finalB-g.b)/g.b)*100:0;
                      const col=ch>15?C.green:ch<-15?C.red:ch>5?C.tealL:ch<-5?C.gold:C.textDim;
                      return(
                        <tr key={g.id} style={{background:i%2===0?"rgba(255,255,255,0.01)":"transparent"}}>
                          <td style={{padding:"3px 7px",color:C.text}}>{g.name}</td>
                          <td style={{padding:"3px 7px"}}><span style={{fontSize:7,padding:"1px 4px",borderRadius:3,background:`${CAT[g.cat]}18`,color:CAT[g.cat],textTransform:"uppercase"}}>{g.cat}</span></td>
                          <td style={{padding:"3px 7px",color:C.textDim}}>{g.tl.toFixed(2)}</td>
                          <td style={{padding:"3px 7px",color:C.textDim,fontFamily:"Courier New,monospace",fontSize:8}}>{g.b<0.001?g.b.toExponential(2):g.b.toFixed(4)}</td>
                          <td style={{padding:"3px 7px",color:col,fontFamily:"Courier New,monospace",fontSize:8}}>{finalB?finalB<0.001?finalB.toExponential(2):finalB.toFixed(4):"—"}</td>
                          <td style={{padding:"3px 7px",fontWeight:700,color:col,fontFamily:"Courier New,monospace"}}>{ch>0?"+":""}{ch.toFixed(1)}%</td>
                          <td style={{padding:"3px 7px"}}><span style={{fontSize:7,padding:"1px 5px",borderRadius:3,background:`${col}18`,color:col}}>{ch>15?"▲▲":ch>5?"▲":ch<-15?"▼▼":ch<-5?"▼":"—"}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TOLERANCE */}
      {tab==="tolerance"&&(
        <div style={{padding:"16px",overflowY:"auto"}}>
          <div style={{fontSize:12,fontWeight:700,color:C.tealL,marginBottom:4}}>Évaluation de tolérance des espèces</div>
          <div style={{fontSize:9,color:C.textDim,marginBottom:16}}>
            Fenêtres de tolérance écologique vs climatologie mensuelle.
            <span style={{color:C.green}}> Vert = optimal</span> · <span style={{color:C.gold}}> Orange = stress</span> · <span style={{color:C.red}}> Rouge = critique</span>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:10}}>
            {Object.entries(TOL).map(([sp,tol])=>{
              const scores=[];
              if(tol.sst&&env.sst!==null){const[o1,o2,l1,l2]=tol.sst;scores.push(env.sst<l1||env.sst>l2?0:env.sst<o1||env.sst>o2?0.5:1);}
              if(tol.ice&&env.ice!==null){const[o1,o2,l1,l2]=tol.ice;scores.push(env.ice<l1||env.ice>l2?0:env.ice<o1||env.ice>o2?0.5:1);}
              if(tol.sal&&env.sal!==null){const[o1,o2,l1,l2]=tol.sal;scores.push(env.sal<l1||env.sal>l2?0:env.sal<o1||env.sal>o2?0.5:1);}
              const sc=scores.length?scores.reduce((a,b)=>a+b,0)/scores.length:null;
              const col=sc===null?C.textDim:sc>=0.8?C.green:sc>=0.5?C.gold:C.red;
              const g=GROUPS.find(x=>x.name===sp);
              return(
                <div key={sp} style={{background:C.card,borderRadius:10,padding:"12px",border:`1px solid ${sc!==null&&sc<0.5?C.red+"44":C.border}`,borderTop:`3px solid ${col}`}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:8,alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontSize:11,fontWeight:700,color:C.text}}>{sp}</div>
                      {g&&<div style={{fontSize:8,color:CAT[g.cat],textTransform:"uppercase",letterSpacing:"1px"}}>{g.cat} · TL {g.tl.toFixed(2)}</div>}
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:20,fontWeight:900,color:col,fontFamily:"Courier New,monospace",lineHeight:1}}>{sc!==null?`${(sc*100).toFixed(0)}%`:"—"}</div>
                      <div style={{fontSize:8,padding:"1px 5px",borderRadius:3,background:`${col}22`,color:col,marginTop:2}}>{sc===null?"N/A":sc>=0.8?"OPTIMAL":sc>=0.5?"STRESS":"CRITIQUE"}</div>
                    </div>
                  </div>
                  <TolBar val={env.sst} range={tol.sst} unit="°C" label="SST"/>
                  <TolBar val={env.ice} range={tol.ice} unit="%" label="Glace de mer"/>
                  <TolBar val={env.sal} range={tol.sal} unit="psu" label="Salinité"/>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PARAMS */}
      {tab==="params"&&(
        <div style={{padding:"14px 16px",overflowX:"auto"}}>
          <div style={{fontSize:11,fontWeight:700,color:C.tealL,marginBottom:12}}>Paramètres Ecopath · 49 Groupes Fonctionnels · Baie d'Ungava 50 000 km²</div>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:9}}>
            <thead>
              <tr style={{background:"rgba(0,212,212,0.08)"}}>
                {["#","Groupe","Cat","TL","B t/km²","P/B","Q/B","EE","Capture"].map(h=>(
                  <th key={h} style={{padding:"5px 7px",textAlign:["Groupe","Cat"].includes(h)?"left":"right",color:C.teal,fontSize:8,borderBottom:`1px solid ${C.tealD}44`,fontWeight:700,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((g,i)=>(
                <tr key={g.id} style={{background:i%2===0?"rgba(255,255,255,0.012)":"transparent"}}>
                  <td style={{padding:"3px 7px",color:C.textDim}}>{g.id}</td>
                  <td style={{padding:"3px 7px",color:C.text,fontWeight:500}}>{g.name}</td>
                  <td style={{padding:"3px 7px"}}><span style={{fontSize:7,padding:"1px 4px",borderRadius:3,background:`${CAT[g.cat]}18`,color:CAT[g.cat],textTransform:"uppercase"}}>{g.cat}</span></td>
                  <td style={{padding:"3px 7px",textAlign:"right"}}><span style={{padding:"1px 4px",borderRadius:3,background:g.tl>=4?"rgba(232,160,32,0.18)":g.tl>=3?"rgba(0,212,212,0.12)":"rgba(184,232,240,0.07)",color:g.tl>=4?C.gold:g.tl>=3?C.teal:C.ice,fontSize:8}}>{g.tl.toFixed(2)}</span></td>
                  <td style={{padding:"3px 7px",textAlign:"right",color:C.text,fontFamily:"Courier New,monospace",fontSize:8}}>{g.b<0.001?g.b.toExponential(2):g.b.toFixed(4)}</td>
                  <td style={{padding:"3px 7px",textAlign:"right",color:C.textDim,fontFamily:"Courier New,monospace",fontSize:8}}>{g.pb?.toFixed(3)??"—"}</td>
                  <td style={{padding:"3px 7px",textAlign:"right",color:C.textDim,fontFamily:"Courier New,monospace",fontSize:8}}>{g.qb?.toFixed(2)??"—"}</td>
                  <td style={{padding:"3px 7px",textAlign:"right"}}>
                    <div style={{display:"flex",alignItems:"center",gap:3,justifyContent:"flex-end"}}>
                      <div style={{width:24,height:3,borderRadius:2,background:"rgba(255,255,255,0.06)"}}><div style={{width:`${g.ee*100}%`,height:"100%",borderRadius:2,background:g.ee>=0.9?C.red:g.ee>=0.5?C.gold:C.teal}}/></div>
                      <span style={{fontSize:8,fontFamily:"Courier New,monospace",color:g.ee>=0.9?C.red:g.ee>=0.5?C.gold:C.textDim}}>{g.ee.toFixed(2)}</span>
                    </div>
                  </td>
                  <td style={{padding:"3px 7px",textAlign:"right",color:g.catch>0?C.gold:C.textDim,fontFamily:"Courier New,monospace",fontSize:8}}>{g.catch>0?g.catch.toExponential(2):"—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <footer style={{padding:"6px 14px",borderTop:`1px solid ${C.border}`,fontSize:8,color:C.textDim,display:"flex",justifyContent:"space-between",background:C.panel,flexShrink:0,flexWrap:"wrap",gap:4}}>
        <span>ECO-UNGAVA · Ecopath/Ecosim · Baie d'Ungava 58.5°N 68.5°W · 50 000 km²</span>
        <span>RCP 2.6/4.5/8.5 → 2100 · Climatologie mensuelle</span>
      </footer>

      <style>{`
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-track{background:#020d14}
        ::-webkit-scrollbar-thumb{background:#006868;border-radius:2px}
      `}</style>
    </div>
  );
}
