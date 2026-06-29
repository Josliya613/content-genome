// ===== Content Genome — App Logic =====
const D = window.CG_DATA;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

// 数字简写
const fmt = (n) => {
  if (n >= 10000) return (n/10000).toFixed(n>=100000?0:1) + "w";
  if (n >= 1000) return (n/1000).toFixed(1) + "k";
  return n + "";
};

// === Hero ===
function renderHero() {
  const c = D.creator;
  $("#hero-meta").innerHTML = `
    <div><div class="k">Creator</div><div class="v">${c.name}</div><div class="s">${c.handle} · ${c.track}</div></div>
    <div><div class="k">Active Since</div><div class="v">${c.activeSince}</div><div class="s">已运营 ${monthsBetween(c.activeSince,"2026-06")} 个月</div></div>
    <div><div class="k">Total Pieces</div><div class="v">${c.totalPieces}</div><div class="s">跨 ${c.platforms.length} 个平台</div></div>
    <div><div class="k">Total Reads</div><div class="v">${c.totalReads}</div><div class="s">粉丝累计 ${c.totalFollowers}</div></div>
  `;
}
function monthsBetween(a,b){const [ay,am]=a.split("-").map(Number),[by,bm]=b.split("-").map(Number);return (by-ay)*12+(bm-am);}

// === Agent Pipeline ===
const AGENTS = [
  { ix:"A1", name:"Content Collector",  role:"采集 7 平台历史内容，建立统一仓库",  out:"Content Repository" },
  { ix:"A2", name:"Genome Extraction",  role:"提取主题/叙事/情绪/标题/价值观/封面",  out:"Genome Report" },
  { ix:"A3", name:"Content Archaeology",role:"扫描全网，识别周期性 & 复活话题",       out:"Historical Insight" },
  { ix:"A4", name:"Pattern Evolution",  role:"对比 Genome × 趋势，划分有效/失效/重生", out:"Evolution Report" },
  { ix:"A5", name:"Opportunity Discovery",role:"输出未来 6-12 个月可创作话题地图",     out:"Opportunity Map" },
  { ix:"A6", name:"Content Creator",    role:"按 Genome 生成多版本草稿（非模板化）",   out:"Drafts" },
  { ix:"A7", name:"Impact Simulation",  role:"预测阅读/互动/生命周期 & 长期价值",       out:"Forecast Report" },
];

function renderPipeline() {
  $("#pipeline").innerHTML = AGENTS.map((a,i)=>`
    <div class="agent-card" data-i="${i}">
      <div class="status"></div>
      <div>
        <div class="ix">${a.ix}</div>
        <h4>${a.name}</h4>
        <div class="role">${a.role}</div>
      </div>
      <div class="out">▶ ${a.out}</div>
    </div>
  `).join("");
  $$(".agent-card").forEach(card=>{
    card.addEventListener("click",()=>activate(parseInt(card.dataset.i)));
  });
  activate(0);
}

let current = 0;
let playing = false;
function activate(i) {
  current = i;
  $$(".agent-card").forEach((c,idx)=>{
    c.classList.toggle("active", idx===i);
    c.classList.toggle("done", idx<i);
  });
  $("#stage-label").textContent = `${AGENTS[i].ix} · ${AGENTS[i].name}`;
  $("#progress-bar").style.width = `${((i+1)/AGENTS.length)*100}%`;
  $$(".detail-panel").forEach((p,idx)=>p.classList.toggle("hidden", idx!==i));
}

function play() {
  playing = !playing;
  $("#btn-play").textContent = playing ? "⏸ 暂停演示" : "▶ 自动演示";
  if (!playing) return;
  const step = () => {
    if (!playing) return;
    const next = (current+1)%AGENTS.length;
    activate(next);
    setTimeout(step, 2600);
  };
  setTimeout(step, 800);
}

// === A1: Repository ===
function renderRepo() {
  const wrap = $("#repo-grid");
  wrap.innerHTML = D.repository.map(r=>{
    const isHot = r.reads >= 800000;
    return `<div class="repo-card">
      <div class="meta"><span>${r.platform} · ${r.date}</span><span>${isHot?"⚡ HOT":""}</span></div>
      <div class="tt">${r.title}</div>
      <div class="tags">
        <span class="tag ${isHot?"hot":""}">${r.type}</span>
        <span class="tag cool">${r.emotion}</span>
        <span class="tag">${r.hook}</span>
      </div>
      <div class="stats">
        <span>阅读 <b>${fmt(r.reads)}</b></span>
        <span>赞 <b>${fmt(r.likes)}</b></span>
        <span>评 <b>${fmt(r.comments)}</b></span>
      </div>
    </div>`;
  }).join("");

  $("#repo-summary").innerHTML = `
    <div><div class="k">已采集</div><div class="v">${D.creator.totalPieces}</div><div class="s">条原创内容</div></div>
    <div><div class="k">平台覆盖</div><div class="v">${D.creator.platforms.length}/7</div><div class="s">${D.creator.platforms.join(" · ")}</div></div>
    <div><div class="k">索引向量</div><div class="v">1.28M</div><div class="s">用于跨内容检索</div></div>
    <div><div class="k">最新更新</div><div class="v">12s ago</div><div class="s">实时增量索引</div></div>
  `;
}

// === A2: Genome ===
function renderGenome() {
  $("#genome-dims").innerHTML = D.genome.dimensions.map(d=>`
    <div class="dim">
      <div class="nm">${d.name}</div>
      <div class="bar"><div style="width:${d.score}%"></div></div>
      <div class="sc">${d.score}</div>
      <div class="nt">${d.note}</div>
    </div>
  `).join("");

  $("#genome-themes").innerHTML = D.genome.topThemes.map(t=>`
    <div class="theme-chip">
      <span class="nm">${t.tag}</span>
      <span class="ct">×${t.count}</span>
      <span class="lift ${t.lift>=1?"up":"down"}">${t.lift>=1?"↑":"↓"} ${t.lift.toFixed(2)}x</span>
    </div>
  `).join("");

  $("#genome-signature").innerHTML = D.genome.signatureMoves.map(s=>`<li>${s}</li>`).join("");

  // Voice radar
  drawRadar("#voice-radar", D.genome.voicePrint);
}

function drawRadar(sel, obj){
  const el = $(sel); if(!el) return;
  const keys = Object.keys(obj), vals = Object.values(obj);
  const cx=140, cy=140, R=100;
  const N = keys.length;
  const pts = vals.map((v,i)=>{
    const a = (Math.PI*2*i/N) - Math.PI/2;
    const r = R*(v/Math.max(...vals));
    return [cx+r*Math.cos(a), cy+r*Math.sin(a)];
  });
  const axisPts = keys.map((k,i)=>{
    const a = (Math.PI*2*i/N) - Math.PI/2;
    return [cx+R*Math.cos(a), cy+R*Math.sin(a), k, a];
  });
  const rings = [0.33,0.66,1].map(f=>{
    const pp = keys.map((_,i)=>{
      const a = (Math.PI*2*i/N) - Math.PI/2;
      return `${cx+R*f*Math.cos(a)},${cy+R*f*Math.sin(a)}`;
    }).join(" ");
    return `<polygon points="${pp}" fill="none" stroke="rgba(255,255,255,0.08)" />`;
  }).join("");
  const poly = `<polygon points="${pts.map(p=>p.join(",")).join(" ")}" fill="rgba(196,242,92,0.18)" stroke="#C4F25C" stroke-width="1.5"/>`;
  const labels = axisPts.map(([x,y,k,a])=>{
    const lx = cx + (R+18)*Math.cos(a);
    const ly = cy + (R+18)*Math.sin(a);
    return `<text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" fill="#9BA199" font-family="JetBrains Mono" font-size="11">${k} ${obj[k]}</text>`;
  }).join("");
  el.innerHTML = `<svg viewBox="0 0 280 280" width="280" height="280">${rings}${poly}${labels}</svg>`;
}

// === A3: Archaeology ===
function renderArchaeology(){
  const sorted = [...D.archaeology].sort((a,b)=>b.revivalScore-a.revivalScore);
  $("#arch-grid").innerHTML = sorted.map(t=>{
    const stateClass = {
      "周期性复活":"s-revive","长期存在":"s-long","持续存在":"s-long",
      "正在爆发":"s-burst","短暂热点":"s-short","已消亡":"s-dead"
    }[t.state]||"";
    return `<div class="arch-item ${t.revivalScore>=80?"hot":""}">
      <div class="topic">${t.topic}</div>
      <div class="peak">峰值 ${t.peak}</div>
      <div class="state ${stateClass}">${t.state}</div>
      <div class="rev"><div class="rev-bar"><div style="width:${t.revivalScore}%"></div></div><div class="rev-sc">${t.revivalScore}</div></div>
      <div class="reason">${t.reason}</div>
    </div>`;
  }).join("");
}

// === A4: Evolution ===
function renderEvolution(){
  const renderCol = (arr) => arr.map(e=>`
    <div class="evo-item">
      <div class="nm">${e.rule}</div>
      <div class="meta"><span>${e.since}</span><span>${e.health}/100</span></div>
      <div class="hb"><div style="width:${e.health}%"></div></div>
      <div class="note">${e.note}</div>
    </div>
  `).join("");
  $("#evo-still").innerHTML = renderCol(D.evolution.stillWorking);
  $("#evo-fade").innerHTML = renderCol(D.evolution.fading);
  $("#evo-reemerge").innerHTML = renderCol(D.evolution.reemerging);
}

// === A5: Opportunities ===
function renderOpportunities(){
  $("#opp-grid").innerHTML = D.opportunities.map(o=>`
    <div class="opp-card">
      <div class="id">${o.id}</div>
      <h4>${o.title}</h4>
      <div class="why">${o.why}</div>
      <div class="grid">
        <div><div class="k">适合平台</div><div class="v">${o.platforms.join(" / ")}</div></div>
        <div><div class="k">推荐发布</div><div class="v">${o.bestTime}</div></div>
        <div><div class="k">目标用户</div><div class="v">${o.audience}</div></div>
        <div><div class="k">竞争度</div><div class="v">${o.competition}</div></div>
      </div>
      <div class="scores">
        <div><div class="k">热度</div><div class="v">${o.heat}</div></div>
        <div><div class="k">长期价值</div><div class="v">${o.longevity}</div></div>
        <div><div class="k">Genome匹配</div><div class="v">${o.fitGenome}</div></div>
      </div>
    </div>
  `).join("");
}

// === A6: Drafts ===
let curDraft = 0;
function renderDrafts(){
  $("#draft-tabs").innerHTML = D.drafts.map((d,i)=>`<button data-i="${i}" class="${i===0?'active':''}">${d.version}</button>`).join("");
  $$("#draft-tabs button").forEach(b=>b.addEventListener("click",()=>{
    curDraft = parseInt(b.dataset.i);
    $$("#draft-tabs button").forEach((x,i)=>x.classList.toggle("active",i===curDraft));
    paintDraft();
  }));
  paintDraft();
}
function paintDraft(){
  const d = D.drafts[curDraft];
  $("#draft-doc").innerHTML = `
    <div class="style-tag">${d.style}</div>
    <h3>${d.title}</h3>
    <div class="blk hook">${d.hook}</div>
    <div class="blk">${d.body}</div>
    <div class="blk end">${d.ending}</div>
  `;
}

// === A7: Forecast ===
function renderForecast(){
  const f = D.forecast;
  const maxP90 = Math.max(...f.metrics.map(m=>m.p90));
  $("#forecast-metrics").innerHTML = f.metrics.map(m=>{
    const w50 = (m.p50/maxP90)*100;
    const w90 = (m.p90/maxP90)*100;
    const wbase = (m.baseline/maxP90)*100;
    return `<div class="metric-row">
      <div class="nm">${m.name}</div>
      <div class="bars">
        <div class="b-p90" style="width:${w90}%"></div>
        <div class="b-p50" style="width:${w50}%"></div>
        <div class="b-base" style="width:${wbase}%"></div>
      </div>
      <div class="v50">${fmt(m.p50)}</div>
      <div class="v90">P90 ${fmt(m.p90)}</div>
    </div>`;
  }).join("");

  // Quality ring
  drawRing("#quality-ring", f.qualityScore);

  // Lifecycle curve
  drawLifecycle("#lifecycle-curve", f.lifecycle);

  $("#risk-list").innerHTML = f.riskFlags.map(r=>`<li>${r}</li>`).join("");
  $("#ltv-text").textContent = f.longTermValue;
  $("#confidence-text").textContent = `${(f.confidence*100).toFixed(0)}%`;
}

function drawRing(sel, score){
  const el = $(sel); if(!el) return;
  const r = 60, c = 2*Math.PI*r;
  const off = c*(1-score/100);
  el.innerHTML = `<svg viewBox="0 0 160 160" width="160" height="160">
    <circle cx="80" cy="80" r="${r}" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="10"/>
    <circle cx="80" cy="80" r="${r}" fill="none" stroke="url(#g1)" stroke-width="10" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 80 80)"/>
    <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C4F25C"/><stop offset="1" stop-color="#7DD3FC"/>
    </linearGradient></defs>
    <text x="80" y="78" text-anchor="middle" fill="#F4EFE6" font-family="Source Serif Pro" font-size="36">${score}</text>
    <text x="80" y="102" text-anchor="middle" fill="#9BA199" font-family="JetBrains Mono" font-size="10" letter-spacing="2">QUALITY</text>
  </svg>`;
}

function drawLifecycle(sel, data){
  const el = $(sel); if(!el) return;
  const W=420, H=180, P=24;
  const maxX = Math.max(...data.map(d=>d.day));
  const x = (d)=> P + (Math.log10(d+1)/Math.log10(maxX+1)) * (W-2*P);
  const y = (h)=> H-P - (h/100)*(H-2*P);
  const path = data.map((d,i)=>`${i?"L":"M"}${x(d.day).toFixed(1)},${y(d.heat).toFixed(1)}`).join(" ");
  const area = `${path} L${x(maxX).toFixed(1)},${H-P} L${x(0).toFixed(1)},${H-P} Z`;
  const dots = data.map(d=>`<circle cx="${x(d.day)}" cy="${y(d.heat)}" r="3" fill="#C4F25C"/>`).join("");
  const labels = data.filter((_,i)=>[0,2,4,6,8].includes(i)).map(d=>
    `<text x="${x(d.day)}" y="${H-6}" text-anchor="middle" fill="#6B7068" font-family="JetBrains Mono" font-size="9">D${d.day}</text>`
  ).join("");
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}">
    <path d="${area}" fill="rgba(196,242,92,0.12)"/>
    <path d="${path}" fill="none" stroke="#C4F25C" stroke-width="2"/>
    ${dots}${labels}
  </svg>`;
}

// === Section nav ===
function setupNav(){
  $$(".topbar nav button").forEach(b=>{
    b.addEventListener("click",()=>{
      $$(".topbar nav button").forEach(x=>x.classList.remove("active"));
      b.classList.add("active");
      const t = $("#"+b.dataset.target);
      if(t) t.scrollIntoView({behavior:"smooth",block:"start"});
    });
  });
  // intersection observer for nav highlight
  const sections = $$(".section");
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        const id = e.target.id;
        $$(".topbar nav button").forEach(b=>b.classList.toggle("active", b.dataset.target===id));
      }
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  sections.forEach(s=>io.observe(s));
}

// === Boot ===
window.addEventListener("DOMContentLoaded", ()=>{
  renderHero();
  renderPipeline();
  renderRepo();
  renderGenome();
  renderArchaeology();
  renderEvolution();
  renderOpportunities();
  renderDrafts();
  renderForecast();
  setupNav();
  $("#btn-play").addEventListener("click", play);
  $("#btn-export").addEventListener("click", ()=>window.print());
});
