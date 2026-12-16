import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, MapPin, Target, Search, Lightbulb, FlaskConical, ShieldCheck, BarChart3, CheckCircle2, Clock, FileText, AlertTriangle } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/Icons'
import { config } from '../lib/config'
import caseStudy from '../content/caseStudy.json'
import architecture from '../content/architecture.json'

type Mode = 'quick' | 'pm' | 'tech'
const modes: {id: Mode; label: string; hint: string}[] = [
  {id:'quick', label:'Recruiter Overview', hint:'Executive summary, problem, solution, metrics, evidence status, CTAs'},
  {id:'pm', label:'Product Deep Dive', hint:'Discovery, framing, prioritization, solution, metrics, experiment, roadmap, trade-offs'},
  {id:'tech', label:'Technical Deep Dive', hint:'Data flow, Gemini role/limits, rule engine, storage, architecture, evaluation, reliability/privacy'},
]

export function CaseStudyPage() {
  const [mode, setMode] = useState<Mode>('quick')
  const [activeArch, setActiveArch] = useState(architecture.components[0].id)
  const arch = architecture.components.find(c => c.id === activeArch) || architecture.components[0]

  const [calc, setCalc] = useState({ eligible: 100000, currentRate: 20, uplift: 3, aov: 1500, margin: 25, adoption: 30, cost: 2000000, aiCost: 100000 })
  const num = (k: keyof typeof calc) => (v: string) => setCalc(p => ({...p, [k]: Number(v || 0)}))
  const out = useMemo(() => {
    const treated = calc.eligible * (calc.adoption/100)
    const incrementalBookings = treated * (calc.uplift/100)
    const incrementalRevenue = incrementalBookings * calc.aov
    const incrementalContribution = incrementalRevenue * (calc.margin/100)
    const totalCost = calc.cost + calc.aiCost
    const roi = totalCost > 0 ? ((incrementalContribution - totalCost) / totalCost) * 100 : 0
    const breakEvenUplift = treated > 0 && calc.aov > 0 && calc.margin > 0 ? (totalCost / (treated * calc.aov * (calc.margin/100))) * 100 : 0
    return { treated, incrementalBookings, incrementalRevenue, incrementalContribution, totalCost, roi, breakEvenUplift }
  }, [calc])
  const fmt = (n:number) => n.toLocaleString('en-IN', {maximumFractionDigits:0})
  const fmtPct = (n:number) => `${n.toLocaleString('en-IN', {maximumFractionDigits:2})}%`
  const fmtINR = (n:number) => `₹${n.toLocaleString('en-IN', {maximumFractionDigits:0})}`
  const show = (m: Mode[]) => m.includes(mode)

  const toc = [
    {id:'summary', label:'Summary'},
    {id:'context', label:'Context'},
    {id:'discovery', label:'Discovery'},
    {id:'problem', label:'Problem framing'},
    {id:'prioritization', label:'Prioritization'},
    {id:'solution', label:'Solution'},
    {id:'metrics', label:'Metrics'},
    {id:'roadmap', label:'90-day plan'},
    {id:'validation', label:'Validation'},
    {id:'tradeoffs', label:'Trade-offs'},
    {id:'architecture', label:'Architecture'},
    {id:'about', label:'About'},
  ]

  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">AI Product Management Case Study · Urban Company (context)</span>
            <h1 className="hero-title">From Customer Discovery to <span className="grad">Product Validation</span></h1>
            <p className="hero-sub"><strong style={{color:'var(--ink)'}}>Problem:</strong> {caseStudy.hero.problemOneLiner}</p>
            <p className="hero-sub" style={{marginTop:-10}}><strong style={{color:'var(--ink)'}}>Outcome:</strong> {caseStudy.hero.outcomeOneLiner}</p>
            <div className="hero-ctas">
              <Link to="/discovery" className="btn btn-primary">Explore Discovery Dashboard <ArrowRight size={16}/></Link>
              <Link to="/planner" className="btn btn-secondary">Try Home Care Planner <ArrowRight size={16}/></Link>
            </div>
            <div className="hero-ctas" style={{marginTop:-10, marginBottom:24}}>
              <a className="btn btn-ghost btn-sm" href={config.repoUrl} target="_blank" rel="noopener noreferrer"><GitHubIcon size={14}/> View GitHub</a>
              <a className="btn btn-ghost btn-sm" href={config.portfolioUrl} target="_blank" rel="noopener noreferrer"><Globe size={14}/> View Portfolio</a>
              <a className="btn btn-ghost btn-sm" href={config.linkedinUrl} target="_blank" rel="noopener noreferrer"><LinkedInIcon size={14}/> Connect on LinkedIn</a>
            </div>
            <div className="hero-meta">
              <span className="meta-pill"><MapPin size={14}/> Hyderabad, India</span>
              <span className="meta-pill"><Target size={14}/> Role: {caseStudy.hero.role}</span>
              <span className="meta-pill"><Clock size={14}/> Timeline: {caseStudy.hero.timeline}</span>
              <span className="meta-pill"><span className="dot" style={{background:'#10b981'}}></span> Live demo prototype</span>
            </div>
          </div>
          <div className="card hero-card">
            <h3>At a glance (What / Why / How / So what)</h3>
            <div className="signal-list">
              <div className="signal-item"><div className="signal-icon"><Search size={16}/></div><div><h4>What</h4><p>Multi-source public VoC structured into an OST (prototype) and a rule-based 90-day Home Care Planner prototype.</p></div></div>
              <div className="signal-item"><div className="signal-icon"><Target size={16}/></div><div><h4>Why</h4><p>Post-service customers lack a clear next step; public feedback is fragmented, slowing prioritization.</p></div></div>
              <div className="signal-item"><div className="signal-icon"><Lightbulb size={16}/></div><div><h4>How</h4><p>Gemini-assisted structuring for unstructured discovery signals + deterministic rules for the planner prototype (explainable).</p></div></div>
              <div className="signal-item"><div className="signal-icon"><BarChart3 size={16}/></div><div><h4>So what</h4><p>A testable hypothesis with defined metrics and a proposed validation plan (no observed business results).</p></div></div>
            </div>
            <div className="divider"></div>
            <p className="small muted"><strong style={{color:'var(--ink)'}}>Disclosure:</strong> Independent portfolio case study using Urban Company as a product context. Not affiliated with or endorsed by Urban Company. No internal UC data.</p>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{paddingTop:0}}>
        <div className="container">
          <div className="card card-pad" style={{display:'flex', justifyContent:'space-between', gap:20, alignItems:'center', flexWrap:'wrap'}}>
            <div>
              <p className="eyebrow" style={{marginBottom:6}}>Table of contents</p>
              <div className="pill-row">{toc.map(t => <a key={t.id} className="btn btn-ghost btn-sm" href={`#${t.id}`}>{t.label}</a>)}</div>
            </div>
            <div>
              <p className="eyebrow" style={{marginBottom:6}}>Viewing mode</p>
              <div className="pill-row">
                {modes.map(m => (
                  <button key={m.id} className={`btn btn-sm ${mode===m.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode(m.id)} aria-pressed={mode===m.id}>{m.label}</button>
                ))}
              </div>
              <p className="small muted" style={{marginTop:8}}>{modes.find(m=>m.id===mode)?.hint}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="summary" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">1. Executive summary</span>
            <h2 className="section-title">The case in <span className="grad">30 seconds</span></h2>
          </div>
          <div className="two-col">
            <div className="card card-pad">
              <ul className="list-check">
                <li><Target size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Context:</strong> Urban Company home-care marketplace. Problem sits in the post-service repeat-booking moment.</span></li>
                <li><Search size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Discovery:</strong> Public VoC collectors + Gemini structuring → OST/priorities/impact/Q&A (live demo).</span></li>
                <li><Lightbulb size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Solution:</strong> Rule-based 90-day Home Care Planner MVP to make next step clear (live demo).</span></li>
                <li><BarChart3 size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Validation:</strong> North-star metric + A/B plan + guardrails defined. <strong>No measured business results</strong> (prototype).</span></li>
              </ul>
            </div>
            <div className="card card-pad">
              <p className="eyebrow">Evidence status (honest)</p>
              <div className="callout callout-warn" style={{marginBottom:12}}><strong>No fabricated metrics.</strong> Numbers in calculator/targets are assumptions/projections. Research sample counts and UC internal data are unavailable in public repos.</div>
              <p className="small muted"><strong style={{color:'var(--ink)'}}>What is real:</strong> Two deployed prototypes with public code. Integrations that require credentials or configuration are labelled accordingly..</p>
              <p className="small muted" style={{marginTop:8}}><strong style={{color:'var(--ink)'}}>What needs evidence:</strong> baseline repeat rate, sample size, user interviews, experiment results.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="context" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">2. Context</span><h2 className="section-title">Where this sits in <span className="grad">Urban Company</span></h2></div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>Business model (public context)</h3>
              <p className="muted" style={{fontSize:14,lineHeight:1.8}}>{caseStudy.context.businessModel}</p>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>Where the user problem sits</h3>
              <p className="muted" style={{fontSize:14,lineHeight:1.8}}>{caseStudy.context.whereProblemSits}</p>
              <p className="small muted" style={{marginTop:12}}><em>{caseStudy.context.note}</em></p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="discovery" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">3. Customer discovery</span><h2 className="section-title">Evidence, method, and <span className="grad">gaps</span></h2><p className="section-lead">Built from public repo artifacts. Gaps are labeled explicitly instead of invented.</p></div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:12}}>Method (what was actually done)</h3>
              <ul className="list-check">{caseStudy.discovery.method.map((m,i)=>(<li key={i}><CheckCircle2 size={16} className="ic"/><span>{m}</span></li>))}</ul>
              <div className="divider"></div>
              <h3 style={{fontSize:16,fontWeight:800,marginBottom:8}}>Sample / evidence size</h3>
              <p className="small muted" style={{lineHeight:1.8}}>{caseStudy.discovery.sample}</p>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:12}}>Key insights (synthesis)</h3>
              <ul className="list-check">{caseStudy.discovery.keyInsights.map((m,i)=>(<li key={i}><Lightbulb size={16} className="ic"/><span>{m}</span></li>))}</ul>
              <div className="divider"></div>
              <h3 style={{fontSize:16,fontWeight:800,marginBottom:8}}>Proxy personas (assumptions)</h3>
              <div style={{display:'flex', flexDirection:'column', gap:10}}>
                {caseStudy.discovery.personas.map((p,i)=>(<div key={i} className="callout"><p style={{fontWeight:700,color:'var(--ink)',marginBottom:4}}>{p.name} <span className="tag tag-warn" style={{marginLeft:6}}>{p.type}</span></p><p className="small muted">{p.description}</p></div>))}
              </div>
              <p className="small muted" style={{marginTop:12}}><AlertTriangle size={13} style={{display:'inline',verticalAlign:'middle'}}/> {caseStudy.discovery.evidenceGap}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="problem" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">4. Problem framing</span><h2 className="section-title">Problem, user, and <span className="grad">JTBD</span></h2></div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>Problem statement</h3>
              <p className="muted" style={{fontSize:14,lineHeight:1.8}}>{caseStudy.problemFraming.problemStatement}</p>
              <div className="divider"></div>
              <p className="small muted"><strong style={{color:'var(--ink)'}}>Target user:</strong> {caseStudy.problemFraming.targetUser}</p>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>Jobs to be done</h3>
              <ul className="list-check">{caseStudy.problemFraming.jtbd.map((j,i)=>(<li key={i}><Target size={16} className="ic"/><span>{j}</span></li>))}</ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="prioritization" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">5. Opportunity prioritization</span><h2 className="section-title">What to build, and <span className="grad">why</span></h2><p className="section-lead">Framework: {caseStudy.prioritization.framework}. Scores are illustrative (1-10) to show PM reasoning, not real UC data.</p></div>
          <div className="card" style={{overflow:'hidden', marginBottom:20}}>
            <div style={{overflowX:'auto'}}>
              <table className="info-table">
                <thead><tr><th>Option</th><th>Reach</th><th>Impact</th><th>Confidence</th><th>Effort</th><th>RICE</th><th>Decision</th><th>Why</th></tr></thead>
                <tbody>
                  {caseStudy.prioritization.options.map((o,i)=>(
                    <tr key={i}>
                      <td style={{fontWeight:600,color:'var(--ink)'}}>{o.name}</td>
                      <td>{o.reach}</td><td>{o.impact}</td><td>{o.confidence}</td><td>{o.effort}</td><td style={{fontWeight:700}}>{o.rice}</td>
                      <td><span className={`tag ${o.decision.includes('Chosen')?'tag-success':o.decision==='Deferred'?'tag-warn':'tag-muted'}`}>{o.decision}</span></td>
                      <td>{o.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="callout callout-warn"><strong>Note:</strong> {caseStudy.prioritization.note}</div>
        </div>
      </section>

      <section className="section section-anchor" id="solution" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">6. Solution</span><h2 className="section-title">AI-assisted discovery + <span className="grad">rule-based MVP</span></h2><p className="section-lead">{caseStudy.solution.summary}</p></div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:12}}>User flow (planner MVP)</h3>
              <ol style={{paddingLeft:18, color:'var(--muted)', fontSize:14, lineHeight:1.9}}>
                {caseStudy.solution.flow.map((s,i)=>(<li key={i}>{s}</li>))}
              </ol>
              <div className="divider"></div>
              <h3 style={{fontSize:16,fontWeight:800,marginBottom:8}}>Human fallback / trust</h3>
              <p className="small muted" style={{lineHeight:1.8}}>{caseStudy.solution.humanFallback}</p>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:12}}>AI role (and limits)</h3>
              <p className="small muted" style={{lineHeight:1.8, marginBottom:12}}>{caseStudy.solution.aiRole}</p>
              <div className="callout" style={{marginBottom:10}}><p style={{fontWeight:700,color:'var(--ink)',marginBottom:4}}>Why AI here</p><p className="small muted">VoC is unstructured, multi-source unstructured — good fit for LLM-assisted extraction/synthesis.</p></div>
              <div className="callout callout-warn"><p style={{fontWeight:700,color:'var(--ink)',marginBottom:4}}>Why NOT AI in planner MVP</p><p className="small muted">Recommendations need explainability, predictable behavior, low latency/cost, and safe fallbacks before using LLM generation.</p></div>
              {show(['tech','pm']) && (
                <div style={{marginTop:12}} className="small muted">
                  <p><strong style={{color:'var(--ink)'}}>Failure modes:</strong> noisy/biased public reviews, extraction hallucination, stale snapshot, missing categories, overconfident prioritization.</p>
                  <p style={{marginTop:6}}><strong style={{color:'var(--ink)'}}>Mitigations:</strong> source labels, human review, confidence labels, rule-based fallback, no auto-booking, evaluation plan.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="metrics" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">7. Success metrics</span><h2 className="section-title">Measure what <span className="grad">matters</span></h2><p className="section-lead">Targets are assumptions/projections unless marked verified. No fabricated actuals.</p></div>
          <div className="grid-3" style={{marginBottom:24}}>
            <div className="card metric-card">
              <p className="metric-label">North Star (Lagging, Proposed)</p>
              <p className="metric-value" style={{fontSize:20}}>{caseStudy.metrics.northStar.name}</p>
              <p className="metric-note">{caseStudy.metrics.northStar.definition}</p>
              <p className="metric-note" style={{marginTop:8, fontFamily:'var(--mono)', fontSize:12}}>{caseStudy.metrics.northStar.formula}</p>
              <span className="tag tag-warn" style={{marginTop:10}}>Target: {caseStudy.metrics.northStar.target}</span>
            </div>
            <div className="card metric-card">
              <p className="metric-label">Leading indicators</p>
              <ul className="list-check">{caseStudy.metrics.leading.map((m,i)=>(<li key={i}><CheckCircle2 size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>{m.name}:</strong> <span className="small muted">{m.target}</span></span></li>))}</ul>
            </div>
            <div className="card metric-card">
              <p className="metric-label">Guardrails</p>
              <ul className="list-check">{caseStudy.metrics.guardrails.map((m,i)=>(<li key={i}><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>{m.name}:</strong> <span className="small muted">{m.target}</span></span></li>))}</ul>
            </div>
          </div>

          <div className="card card-pad">
            <div style={{display:'flex', justifyContent:'space-between', gap:16, flexWrap:'wrap', alignItems:'flex-start', marginBottom:18}}>
              <div>
                <p className="eyebrow">Illustrative scenario model</p>
                <h3 style={{fontSize:22, fontWeight:800, letterSpacing:'-0.02em', marginBottom:6}}>Impact calculator (assumption-only)</h3>
                <p className="small muted" style={{maxWidth:760, lineHeight:1.75}}>Adjust assumptions to estimate directional impact. <strong style={{color:'var(--ink)'}}>Not actual performance.</strong> Formula: incremental bookings = eligible × adoption × uplift; contribution = bookings × AOV × margin.</p>
              </div>
              <span className="tag tag-warn">Projection / illustrative</span>
            </div>
            <div className="calc-grid">
              <div>
                <div className="field"><label>Eligible customers (90-day window)</label><input className="input" type="number" value={calc.eligible} onChange={e=>num('eligible')(e.target.value)} /></div>
                <div className="field"><label>Current 90-day repeat rate (%)</label><input className="input" type="number" value={calc.currentRate} onChange={e=>num('currentRate')(e.target.value)} /></div>
                <div className="field"><label>Expected incremental uplift (pp)</label><input className="input" type="number" value={calc.uplift} onChange={e=>num('uplift')(e.target.value)} /><p className="field-hint">Percentage-point uplift (assumption).</p></div>
                <div className="field"><label>Adoption / exposure rate (%)</label><input className="input" type="number" value={calc.adoption} onChange={e=>num('adoption')(e.target.value)} /></div>
                <div className="field"><label>Average order value (₹)</label><input className="input" type="number" value={calc.aov} onChange={e=>num('aov')(e.target.value)} /></div>
                <div className="field"><label>Contribution margin (%)</label><input className="input" type="number" value={calc.margin} onChange={e=>num('margin')(e.target.value)} /></div>
                <div className="field"><label>Implementation cost (₹)</label><input className="input" type="number" value={calc.cost} onChange={e=>num('cost')(e.target.value)} /></div>
                <div className="field"><label>Discovery AI and infrastructure cost (₹, if any)</label><input className="input" type="number" value={calc.aiCost} onChange={e=>num('aiCost')(e.target.value)} /><p className="field-hint">Planner prototype uses deterministic rules (no per-user LLM inference). Discovery pipeline work may incur API/infrastructure costs.</p></div>
              </div>
              <div>
                <div className="card" style={{padding:20, background:'#fff'}}>
                  <p className="metric-label" style={{marginBottom:12}}>Estimated outcomes (illustrative)</p>
                  <div className="result-row"><span>Treated customers (eligible × adoption)</span><strong>{fmt(out.treated)}</strong></div>
                  <div className="result-row"><span>Incremental repeat bookings</span><strong>{fmt(out.incrementalBookings)}</strong></div>
                  <div className="result-row"><span>Incremental revenue</span><strong>{fmtINR(out.incrementalRevenue)}</strong></div>
                  <div className="result-row result-highlight"><span>Incremental contribution</span><strong>{fmtINR(out.incrementalContribution)}</strong></div>
                  <div className="result-row"><span>Total cost (impl. + AI)</span><strong>{fmtINR(out.totalCost)}</strong></div>
                  <div className="result-row"><span>Estimated ROI</span><strong style={{color: out.roi >= 0 ? '#047857' : '#b91c1c'}}>{fmtPct(out.roi)}</strong></div>
                  <div className="result-row"><span>Break-even uplift (pp)</span><strong>{fmtPct(out.breakEvenUplift)}</strong></div>
                </div>
                <div className="callout callout-warn" style={{marginTop:16}}><strong>Limits:</strong> Simple linear model; no seasonality, cannibalization, multi-booking effects, or confidence intervals. Use as a decision aid, not a forecast.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="roadmap" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">8. 90-day plan</span><h2 className="section-title">Phased roadmap with <span className="grad">owners & risks</span></h2></div>
          <div className="grid-3">
            {caseStudy.roadmap.map((r,i)=>(
              <div className="card card-pad" key={i}>
                <p className="eyebrow" style={{marginBottom:8}}>Phase {i+1}</p>
                <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>{r.phase}</h3>
                <ul className="list-check">{r.milestones.map((m,j)=>(<li key={j}><CheckCircle2 size={15} className="ic"/><span>{m}</span></li>))}</ul>
                <div className="divider"></div>
                <p className="small muted"><strong style={{color:'var(--ink)'}}>Owners:</strong> {r.owner}</p>
                <p className="small muted" style={{marginTop:8}}><strong style={{color:'var(--ink)'}}>Risks:</strong> {r.risks}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="validation" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">9. Validation</span><h2 className="section-title">Test design, results, and <span className="grad">learnings</span></h2></div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>Test design (proposed)</h3>
              <p className="small muted" style={{lineHeight:1.8, marginBottom:12}}>{caseStudy.validation.design}</p>
              <p style={{fontWeight:700,fontSize:14,color:'var(--ink)', marginBottom:8}}>Hypotheses</p>
              <ul className="list-check">{caseStudy.validation.hypotheses.map((h,i)=>(<li key={i}><FlaskConical size={15} className="ic"/><span>{h}</span></li>))}</ul>
              <div className="divider"></div>
              <p style={{fontWeight:700,fontSize:14,color:'var(--ink)', marginBottom:8}}>Decision rule</p>
              <p className="small muted" style={{lineHeight:1.8}}>Ship if primary metric (90-day repeat rate) improves with statistical confidence and no guardrail regressions. Iterate if inconclusive. Roll back if guardrails degrade.</p>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:10}}>Expected outcomes</h3>
              <div className="callout callout-warn" style={{marginBottom:12}}><strong>Projection only:</strong> {caseStudy.validation.results}</div>
              <p style={{fontWeight:700,fontSize:14,color:'var(--ink)', marginBottom:8}}>Design rationale and hypotheses</p>
              <ul className="list-check">{caseStudy.validation.learnings.map((l,i)=>(<li key={i}><Lightbulb size={15} className="ic"/><span>{l}</span></li>))}</ul>
              <div style={{marginTop:12}}><span className="tag tag-warn">No live experiment run</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="tradeoffs" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">10. Trade-offs & next steps</span><h2 className="section-title">What was cut, <span className="grad">what comes next</span></h2></div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:12}}>Trade-offs / what was NOT built</h3>
              <ul className="list-check">{caseStudy.tradeoffs.map((t,i)=>(<li key={i}><AlertTriangle size={15} className="ic"/><span>{t}</span></li>))}</ul>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18,fontWeight:800,marginBottom:12}}>Next steps</h3>
              <ul className="list-check">{caseStudy.nextSteps.map((t,i)=>(<li key={i}><ArrowRight size={15} className="ic"/><span>{t}</span></li>))}</ul>
              <div className="divider"></div>
              <h3 style={{fontSize:16,fontWeight:800,marginBottom:8}}>Evidence gaps and next validation steps</h3>
              <ul className="list-check">
                <li><AlertTriangle size={15} className="ic"/><span>What is the documented VoC sample size, date range, and channel breakdown? Evidence not yet available; required before this claim can be validated.</span></li>
                <li><AlertTriangle size={15} className="ic"/><span>Any documented user interviews or usability tests (counts, method, findings)? Evidence not yet available; required before this claim can be validated.</span></li>
                <li><AlertTriangle size={15} className="ic"/><span>What is baseline 90-day repeat rate and eligible-customer definition? Evidence not yet available; required before experiment sizing can be validated.</span></li>
                <li><AlertTriangle size={15} className="ic"/><span>Is the planner Apps Script endpoint active and storing responses? Evidence not yet available; required before this claim can be validated.</span></li>
                <li><AlertTriangle size={15} className="ic"/><span>Which Gemini model/version, prompt, and schema were used in extraction runs, and on how many records? Evidence not yet available; required before this claim can be validated.</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-anchor" id="architecture" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">System architecture</span><h2 className="section-title">How it <span className="grad">fits together</span></h2><p className="section-lead">Based on repository artifacts. Solid connectors indicate implemented links described in repos; dashed connectors indicate proposed or manual links. The Discovery Dashboard and Planner are independent deployments with no automatic runtime data link unless explicitly built later.</p></div>
                    <div className="flow-row" aria-label="Implemented discovery pipeline">
            <span className="flow-pill">Public sources</span><span className="flow-arrow">→</span>
            <span className="flow-pill">Collectors</span><span className="flow-arrow">→</span>
            <span className="flow-pill">Gemini-assisted structuring</span><span className="flow-arrow">→</span>
            <span className="flow-pill">Reviewed snapshot / Sheets</span><span className="flow-arrow">→</span>
            <span className="flow-pill">Discovery Dashboard</span>
          </div>
          <p className="small" style={{fontWeight:700,color:'var(--ink)',margin:'14px 0 8px'}}>Proposed product validation flow (not an automatic runtime link)</p>
          <div className="flow-row" aria-label="Proposed product validation flow">
            <span className="flow-pill dashed">Eligible post-service customer</span><span className="flow-arrow">→</span>
            <span className="flow-pill dashed">Planner exposure</span><span className="flow-arrow">→</span>
            <span className="flow-pill dashed">Deterministic rule engine</span><span className="flow-arrow">→</span>
            <span className="flow-pill dashed">Recommendation / intent events</span><span className="flow-arrow">→</span>
            <span className="flow-pill dashed">Experiment analysis</span>
          </div>
          <p className="small muted" style={{marginTop:10}}>Legend: solid = implemented as described in repos; dashed = proposed or manual. No automatic runtime connection between Dashboard and Planner unless built separately.</p>
          <div className="arch-grid">
            {architecture.components.map(c => (
              <button key={c.id} className={`arch-node ${activeArch===c.id?'active':''}`} onClick={() => setActiveArch(c.id)}>
                <span className={`tag ${c.status.includes('implemented') && !c.status.includes('needs') ? 'tag-success' : c.status.includes('needs') ? 'tag-warn' : 'tag-muted'}`} style={{fontSize:9}}>{c.status}</span>
                <h4>{c.label}</h4>
                <p>{c.tech}</p>
              </button>
            ))}
          </div>
          <div className="arch-detail">
            <div style={{display:'flex', gap:10, alignItems:'center', marginBottom:12, flexWrap:'wrap'}}>
              <h4 style={{margin:0}}>{arch.label}</h4>
              <span className={`tag ${arch.status.includes('implemented') && !arch.status.includes('needs') ? 'tag-success':'tag-warn'}`}>{arch.status}</span>
            </div>
            <dl><dt>Technology</dt><dd>{arch.tech}</dd><dt>Input / Output</dt><dd>{arch.io}</dd><dt>Notes</dt><dd>{arch.notes}</dd></dl>
          </div>
          {show(['tech']) && (
          <div className="card card-pad" style={{marginTop:24}}>
            <h3 style={{fontSize:18, fontWeight:800, marginBottom:12}}>AI evaluation & responsible AI (proposed framework)</h3>
            <div className="grid-2">
              <ul className="list-check">
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Grounding:</strong> Discovery Q&A should cite evidence from snapshot/sheet; measure unsupported-claim rate.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Extraction quality:</strong> Track precision/recall for theme/opportunity labeling on a sampled, human-reviewed set.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Hallucination/drift:</strong> Monitor "no evidence" responses, schema validity, and duplicate/contradictory signals.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Privacy:</strong> Do not send PII/secrets to LLMs; redact/mask before processing; least-privilege access.</span></li>
              </ul>
              <ul className="list-check">
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Cost & latency:</strong> Track tokens/cost per run and pipeline latency; cap retries and batch safely.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Human oversight:</strong> PM reviews priority decisions; AI assists synthesis, not final accountability.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Fallbacks:</strong> Use cached snapshot when live fetch fails; rule-based planner works without AI.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Status:</strong> Proposed evaluation framework; no automated eval metrics are published in the repos.</span></li>
              </ul>
            </div>
          </div>
          )}
        </div>
      </section>

      <section className="section section-anchor" id="about" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header"><span className="eyebrow">11. Contact / about</span><h2 className="section-title">Built by <span className="grad">Aditya Kumar</span></h2><p className="section-lead">Aspiring AI Product Manager focused on turning real user problems into practical, measurable AI-powered products.</p></div>
          <div className="about-grid">
            <div className="card about-card">
              <p className="about-name">{config.author.name}</p>
              <p className="about-role">{config.author.role}</p>
              <p className="about-bio">{config.author.summary}</p>
              <div className="about-links">
                <a className="btn btn-primary btn-sm" href={config.portfolioUrl} target="_blank" rel="noopener noreferrer"><Globe size={14}/> Portfolio</a>
                <a className="btn btn-secondary btn-sm" href={config.githubProfile} target="_blank" rel="noopener noreferrer"><GitHubIcon size={14}/> GitHub</a>
                <a className="btn btn-secondary btn-sm" href={config.linkedinUrl} target="_blank" rel="noopener noreferrer"><LinkedInIcon size={14}/> LinkedIn</a>
                <a className="btn btn-ghost btn-sm" href={config.resumeUrl} target="_blank" rel="noopener noreferrer"><FileText size={14}/> Resume</a>
              </div>
            </div>
            <div className="card about-card">
              <div className="about-facts">
                <div className="about-fact"><span className="k">Location</span><span className="v">{config.author.location}</span></div>
                <div className="about-fact"><span className="k">Experience</span><span className="v">{config.author.experience}</span></div>
                <div className="about-fact"><span className="k">Focus</span><span className="v">AI Product Management, GenAI workflows, RAG systems, human-in-the-loop systems, responsible AI.</span></div>
                <div className="about-fact"><span className="k">This project</span><span className="v">Independent case study connecting customer discovery (VoC + AI synthesis) to a testable MVP (rule-based planner) with clear metrics.</span></div>
                <div className="about-fact"><span className="k">Open to</span><span className="v">{config.author.openTo}</span></div>
              </div>
            </div>
          </div>
          <div className="callout callout-warn" style={{marginTop:20}}><strong>Disclosure:</strong> This is an independent portfolio case study created by Aditya Kumar. It uses Urban Company as a product context for demonstration purposes and is not affiliated with, endorsed by, or sponsored by Urban Company. No internal Urban Company data was used.</div>
        </div>
      </section>

      <section className="section" style={{paddingTop:0}}>
        <div className="container">
          <div className="card card-pad" style={{display:'flex', justifyContent:'space-between', gap:24, alignItems:'center', flexWrap:'wrap', background:'linear-gradient(135deg, rgba(109,63,198,0.08), rgba(192,132,252,0.12))'}}>
            <div>
              <p className="eyebrow">Explore the live work</p>
              <h2 style={{fontSize:28, fontWeight:800, letterSpacing:'-0.02em', marginBottom:8}}>See the discovery and the MVP</h2>
              <p className="muted" style={{maxWidth:620, lineHeight:1.75}}>Both demos are live, original deployments. The dashboard shows how customer evidence was organized; the planner shows the product hypothesis in action.</p>
            </div>
            <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
              <Link to="/discovery" className="btn btn-primary">Open Discovery Dashboard <ArrowRight size={16}/></Link>
              <Link to="/planner" className="btn btn-secondary">Open Home Care Planner <ArrowRight size={16}/></Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
