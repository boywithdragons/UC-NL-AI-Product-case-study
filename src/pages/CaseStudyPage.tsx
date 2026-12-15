
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe, MapPin, Target, Search, Lightbulb, FlaskConical, ShieldCheck, BarChart3, CheckCircle2, Clock, FileText } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '../components/Icons'
import { config } from '../lib/config'
import caseStudy from '../content/caseStudy.json'
import decisions from '../content/decisions.json'
import metrics from '../content/metrics.json'
import experiment from '../content/experiment.json'
import architecture from '../content/architecture.json'

type Mode = 'quick' | 'pm' | 'tech'
const modes: {id: Mode; label: string; hint: string}[] = [
  {id:'quick', label:'Quick Overview', hint:'For recruiters (30–60 sec)'},
  {id:'pm', label:'Product Deep Dive', hint:'For PM / hiring managers'},
  {id:'tech', label:'Technical Deep Dive', hint:'For AI / engineering interviewers'},
]

export function CaseStudyPage() {
  const [mode, setMode] = useState<Mode>('quick')
  const [activeStage, setActiveStage] = useState(caseStudy.stages[0].id)
  const [activeArch, setActiveArch] = useState(architecture.components[0].id)
  const stage = caseStudy.stages.find(s => s.id === activeStage) || caseStudy.stages[0]
  const arch = architecture.components.find(c => c.id === activeArch) || architecture.components[0]

  // Impact calculator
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

  return (
    <div>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">AI Product Management Case Study · Urban Company</span>
            <h1 className="hero-title">From Customer Discovery to <span className="grad">Product Validation</span></h1>
            <p className="hero-sub">
              An AI-assisted product case study that turns scattered home-care feedback into prioritized opportunities and a testable 90-day Home Care Planner MVP.
            </p>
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
              <span className="meta-pill"><Target size={14}/> Role: Independent AI PM case study</span>
              <span className="meta-pill"><span className="dot" style={{background:'#10b981'}}></span> Status: Live demo prototype</span>
              <span className="meta-pill"><CheckCircle2 size={14}/> Original demos preserved</span>
            </div>
          </div>
          <div className="card hero-card">
            <h3>What this project demonstrates</h3>
            <div className="signal-list">
              <div className="signal-item"><div className="signal-icon"><Search size={16}/></div><div><h4>Customer discovery</h4><p>Multi-source VoC signals (reviews, Reddit, YouTube, app stores) organized into an Opportunity Solution Tree.</p></div></div>
              <div className="signal-item"><div className="signal-icon"><Lightbulb size={16}/></div><div><h4>AI-assisted synthesis</h4><p>Gemini used in the discovery pipeline to structure unstructured feedback into usable product signals.</p></div></div>
              <div className="signal-item"><div className="signal-icon"><FlaskConical size={16}/></div><div><h4>MVP hypothesis</h4><p>A rule-based 90-day Home Care Planner tests the “what should I book next?” moment.</p></div></div>
              <div className="signal-item"><div className="signal-icon"><BarChart3 size={16}/></div><div><h4>Measurement mindset</h4><p>Success metrics, experiment design, and an illustrative impact model (no fabricated outcomes).</p></div></div>
            </div>
            <div className="divider"></div>
            <p className="small muted"><strong style={{color:'var(--ink)'}}>Disclosure:</strong> Independent portfolio case study using Urban Company as a product context. Not affiliated with or endorsed by Urban Company.</p>
          </div>
        </div>
      </section>

      {/* MODE SELECTOR */}
      <section className="section-sm" style={{paddingTop:0}}>
        <div className="container">
          <div className="card card-pad" style={{display:'flex', justifyContent:'space-between', gap:20, alignItems:'center', flexWrap:'wrap'}}>
            <div>
              <p className="eyebrow" style={{marginBottom:6}}>Viewing mode</p>
              <p style={{fontSize:14, color:'var(--muted)'}}>Choose the depth that fits your time. All modes use the same verified content.</p>
            </div>
            <div className="pill-row">
              {modes.map(m => (
                <button key={m.id} className={`btn btn-sm ${mode===m.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setMode(m.id)} aria-pressed={mode===m.id}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <p className="small muted" style={{marginTop:10}}>{modes.find(m=>m.id===mode)?.hint}</p>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="section section-anchor" id="journey">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Product journey</span>
            <h2 className="section-title">From signal to <span className="grad">testable solution</span></h2>
            <p className="section-lead">The two live projects are parts of one flow: discover and prioritize customer problems, then prototype a solution hypothesis. Click a stage to see what is implemented vs. proposed.</p>
          </div>
          <div className="journey-track">
            {caseStudy.stages.map((s, i) => (
              <button key={s.id} className={`journey-step ${activeStage===s.id ? 'active':''}`} onClick={() => setActiveStage(s.id)}>
                <span className="journey-num">0{i+1}</span>
                <h4>{s.label}</h4>
                <span className={`tag ${s.status==='implemented'?'tag-success': s.status==='proposed'?'tag-warn':'tag-muted'}`} style={{fontSize:9}}>
                  {s.status === 'implemented' ? <><CheckCircle2 size={10}/> Implemented</> : <><Clock size={10}/> Proposed</>}
                </span>
              </button>
            ))}
          </div>
          <div className="journey-detail">
            <div style={{display:'flex', gap:10, alignItems:'center', marginBottom:8, flexWrap:'wrap'}}>
              <h4>{stage.label}</h4>
              <span className={`tag ${stage.status==='implemented'?'tag-success':'tag-warn'}`}>{stage.status}</span>
            </div>
            <p>{stage.detail}</p>
          </div>
        </div>
      </section>

      {/* EXEC SUMMARY / PROBLEM */}
      <section className="section section-anchor" id="summary" style={{paddingTop:0}}>
        <div className="container">
          <div className="two-col">
            <div className="card card-pad">
              <p className="eyebrow">Executive summary</p>
              <h2 style={{fontSize:24, fontWeight:800, marginBottom:12, letterSpacing:'-0.02em'}}>The case in 30 seconds</h2>
              <ul className="list-check">
                <li><Target size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Context:</strong> Urban Company home-care customers share feedback across many public channels; recurring problems and next-best actions are hard to see.</span></li>
                <li><Search size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Discovery:</strong> Built a VoC dashboard that collects/organizes signals and uses Gemini to structure unstructured feedback into an OST.</span></li>
                <li><Lightbulb size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Solution hypothesis:</strong> A rule-based 90-day Home Care Planner helps users decide what to book next after a service.</span></li>
                <li><BarChart3 size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Validation:</strong> Impact model is illustrative; experiment and measurement plan are proposed (no fabricated business results).</span></li>
              </ul>
            </div>
            <div className="card card-pad">
              <p className="eyebrow">Problem statement</p>
              <h2 style={{fontSize:24, fontWeight:800, marginBottom:12, letterSpacing:'-0.02em'}}>The real user problem</h2>
              <p style={{fontSize:14, color:'var(--muted)', lineHeight:1.8, marginBottom:14}}>{caseStudy.problem}</p>
              <div className="callout callout-info">
                <strong>Hypothesis (not a claim):</strong> If customers get a clear, personalized 90-day care plan after a service, they may be more likely to return for the next relevant booking. This needs experiment validation.
              </div>
              <div style={{marginTop:14}}>
                <p className="small muted"><strong style={{color:'var(--ink)'}}>Target user:</strong> Urban Company home-care customer who has recently booked a service and is unsure what to do next.</p>
                <p className="small muted" style={{marginTop:6}}><strong style={{color:'var(--ink)'}}>Business metric of interest:</strong> 90-day repeat booking rate (proposed North Star).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DECISIONS */}
      {show(['quick','pm','tech']) && (
      <section className="section section-anchor" id="decisions" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Product decisions</span>
            <h2 className="section-title">Why this <span className="grad">solution</span></h2>
            <p className="section-lead">Key decisions behind the two projects, grounded in what the repos actually implement.</p>
          </div>
          <div className="two-col">
            <div className="card card-pad">
              <h3 style={{fontSize:18, fontWeight:800, marginBottom:12}}>Evidence used</h3>
              <ul className="list-check">
                {decisions.problemEvidence.map((e,i)=>(<li key={i}><CheckCircle2 size={16} className="ic"/><span>{e}</span></li>))}
              </ul>
              <div className="divider"></div>
              <h3 style={{fontSize:18, fontWeight:800, marginBottom:12}}>Why the Home Care Planner</h3>
              <ul className="list-check">
                {decisions.whyPlanner.map((e,i)=>(<li key={i}><Lightbulb size={16} className="ic"/><span>{e}</span></li>))}
              </ul>
            </div>
            <div className="card card-pad">
              <h3 style={{fontSize:18, fontWeight:800, marginBottom:12}}>Trade-offs</h3>
              <div style={{display:'flex', flexDirection:'column', gap:14}}>
                {decisions.tradeoffs.map((t,i)=>(
                  <div key={i} style={{paddingBottom:14, borderBottom: i < decisions.tradeoffs.length-1 ? '1px solid var(--line)':'none'}}>
                    <p style={{fontSize:14, fontWeight:700, color:'var(--ink)', marginBottom:6}}>{t.decision}</p>
                    <p className="small muted"><strong style={{color:'#047857'}}>Gain:</strong> {t.gain}</p>
                    <p className="small muted" style={{marginTop:4}}><strong style={{color:'#b45309'}}>Cost/risk:</strong> {t.cost}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {show(['pm','tech']) && (
          <div className="card card-pad" style={{marginTop:24}}>
            <h3 style={{fontSize:18, fontWeight:800, marginBottom:12}}>AI vs. rule-based: the deliberate split</h3>
            <div className="grid-2">
              <div className="callout">
                <p style={{fontWeight:700, color:'var(--ink)', marginBottom:6}}>Where AI is used (Discovery Dashboard)</p>
                <p className="small muted" style={{lineHeight:1.8}}><strong style={{color:'var(--ink)'}}>Gemini</strong> structures messy, unstructured feedback from multiple sources into signals/themes for the OST. This is a good fit because inputs are noisy and varied. Trade-off: requires grounding/evaluation, and has cost/latency/variability.</p>
              </div>
              <div className="callout">
                <p style={{fontWeight:700, color:'var(--ink)', marginBottom:6}}>Where rules are used (Home Care Planner)</p>
                <p className="small muted" style={{lineHeight:1.8}}>The planner uses <strong style={{color:'var(--ink)'}}>deterministic rule-based logic</strong> to generate a 90-day plan. This is a good fit for an MVP: explainable, testable, fast, and cheap. Trade-off: less adaptive than a learned/LLM system until real usage data exists.</p>
              </div>
            </div>
            <p className="small muted" style={{marginTop:14}}><strong style={{color:'var(--ink)'}}>Responsible AI note:</strong> AI is used for synthesis, not for making irreversible customer decisions. The planner shows recommendations transparently; no automated booking is made. Personal/sensitive data should be minimized and never sent to third-party AI services without consent.</p>
          </div>
          )}
        </div>
      </section>
      )}

      {/* IMPACT */}
      <section className="section section-anchor" id="impact" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Impact &amp; validation</span>
            <h2 className="section-title">Measure what <span className="grad">matters</span></h2>
            <p className="section-lead">No fabricated outcomes. This section separates proposed metrics and an illustrative scenario model from measured results (none published in the source repos).</p>
          </div>

          <div className="grid-3" style={{marginBottom:24}}>
            <div className="card metric-card">
              <p className="metric-label">North Star (Proposed)</p>
              <p className="metric-value" style={{fontSize:20}}>{metrics.northStar.name.replace(' (Proposed North Star)','')}</p>
              <p className="metric-note">{metrics.northStar.why}</p>
              <span className="tag tag-warn" style={{marginTop:10}}>Proposed</span>
            </div>
            <div className="card metric-card">
              <p className="metric-label">How it's calculated</p>
              <p className="metric-note" style={{fontFamily:'var(--mono)', fontSize:12, color:'var(--ink-soft)'}}>{metrics.northStar.formula}</p>
              <p className="metric-note" style={{marginTop:8}}>{metrics.northStar.definition}</p>
            </div>
            <div className="card metric-card">
              <p className="metric-label">Evidence status</p>
              <p className="metric-value" style={{fontSize:20}}>No measured results</p>
              <p className="metric-note">The repos contain working demos and an impact scenario model, but no published A/B results or production metrics. Validation is proposed below.</p>
              <span className="tag tag-muted" style={{marginTop:10}}>Awaiting validation</span>
            </div>
          </div>

          {show(['pm','tech']) && (
          <div className="card" style={{overflow:'hidden', marginBottom:24}}>
            <div style={{padding:'18px 22px', borderBottom:'1px solid var(--line)'}}>
              <h3 style={{fontSize:16, fontWeight:800}}>Supporting metrics (proposed)</h3>
            </div>
            <div style={{overflowX:'auto'}}>
              <table className="info-table">
                <thead><tr><th>Metric</th><th>Definition</th><th>Formula</th><th>Status</th></tr></thead>
                <tbody>
                  {metrics.supporting.map((m,i)=>(
                    <tr key={i}>
                      <td style={{fontWeight:600, color:'var(--ink)'}}>{m.name}</td>
                      <td>{m.definition}</td>
                      <td style={{fontFamily:'var(--mono)', fontSize:11}}>{m.formula}</td>
                      <td><span className={`tag ${m.status==='Awaiting Validation'?'tag-muted':'tag-warn'}`}>{m.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          )}

          {/* Calculator */}
          <div className="card card-pad">
            <div style={{display:'flex', justifyContent:'space-between', gap:16, flexWrap:'wrap', alignItems:'flex-start', marginBottom:18}}>
              <div>
                <p className="eyebrow">Illustrative scenario model</p>
                <h3 style={{fontSize:22, fontWeight:800, letterSpacing:'-0.02em', marginBottom:6}}>Impact calculator</h3>
                <p className="small muted" style={{maxWidth:760, lineHeight:1.75}}>Adjust assumptions to estimate directional impact. This is <strong style={{color:'var(--ink)'}}>not</strong> actual performance. Formula: incremental bookings = eligible × adoption × uplift; contribution = bookings × AOV × margin.</p>
              </div>
              <span className="tag tag-warn">Hypothesis / illustrative</span>
            </div>
            <div className="calc-grid">
              <div>
                <div className="field"><label>Eligible customers (90-day window)</label><input className="input" type="number" value={calc.eligible} onChange={e=>num('eligible')(e.target.value)} /></div>
                <div className="field"><label>Current 90-day repeat rate (%)</label><input className="input" type="number" value={calc.currentRate} onChange={e=>num('currentRate')(e.target.value)} /></div>
                <div className="field"><label>Expected incremental uplift (pp)</label><input className="input" type="number" value={calc.uplift} onChange={e=>num('uplift')(e.target.value)} /><p className="field-hint">Percentage-point uplift (not relative).</p></div>
                <div className="field"><label>Adoption / exposure rate (%)</label><input className="input" type="number" value={calc.adoption} onChange={e=>num('adoption')(e.target.value)} /></div>
                <div className="field"><label>Average order value (₹)</label><input className="input" type="number" value={calc.aov} onChange={e=>num('aov')(e.target.value)} /></div>
                <div className="field"><label>Contribution margin (%)</label><input className="input" type="number" value={calc.margin} onChange={e=>num('margin')(e.target.value)} /></div>
                <div className="field"><label>Implementation cost (₹)</label><input className="input" type="number" value={calc.cost} onChange={e=>num('cost')(e.target.value)} /></div>
                <div className="field"><label>AI/inference cost (₹, if any)</label><input className="input" type="number" value={calc.aiCost} onChange={e=>num('aiCost')(e.target.value)} /><p className="field-hint">Planner MVP is rule-based (no per-user inference). Discovery pipeline may incur AI cost.</p></div>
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
                <div className="callout callout-warn" style={{marginTop:16}}>
                  <strong>Assumptions &amp; limits:</strong> Simple linear model; no seasonality, cannibalization, or multi-booking effects. Adoption and uplift are assumptions. Use as a decision aid, not a forecast.
                </div>
              </div>
            </div>
          </div>

          {show(['pm','tech']) && (
          <div className="card card-pad" style={{marginTop:24}}>
            <p className="eyebrow">Experiment design (proposed)</p>
            <h3 style={{fontSize:20, fontWeight:800, marginBottom:10}}>Validation plan</h3>
            <p style={{fontSize:14, color:'var(--muted)', lineHeight:1.8, marginBottom:16}}>{experiment.hypothesis}</p>
            <div className="grid-2">
              <div>
                <p className="small" style={{fontWeight:700, color:'var(--ink)', marginBottom:6}}>Design</p>
                <p className="small muted" style={{lineHeight:1.8}}>{experiment.design}</p>
                <p className="small" style={{fontWeight:700, color:'var(--ink)', margin:'14px 0 6px'}}>Primary metric</p>
                <p className="small muted">{experiment.primaryMetric}</p>
                <p className="small" style={{fontWeight:700, color:'var(--ink)', margin:'14px 0 6px'}}>Secondary metrics</p>
                <p className="small muted">{experiment.secondary.join(' · ')}</p>
              </div>
              <div>
                <p className="small" style={{fontWeight:700, color:'var(--ink)', marginBottom:6}}>Guardrails</p>
                <p className="small muted" style={{lineHeight:1.8}}>{experiment.guardrails.join(' · ')}</p>
                <p className="small" style={{fontWeight:700, color:'var(--ink)', margin:'14px 0 6px'}}>Decision rule</p>
                <p className="small muted" style={{lineHeight:1.8}}>Ship if primary metric improves with statistical confidence and no guardrail regressions. Iterate if uplift is inconclusive. Roll back if guardrails degrade.</p>
                <div style={{marginTop:12}}><span className="tag tag-warn">{experiment.status}</span></div>
              </div>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="section section-anchor" id="architecture" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">System architecture</span>
            <h2 className="section-title">How it <span className="grad">fits together</span></h2>
            <p className="section-lead">Based on the actual repos. Solid flow = implemented. Dashed = proposed/optional. The discovery dashboard and planner are independent deployments (no automatic runtime data link between them in the source repos).</p>
          </div>

          <div className="flow-row" aria-label="System flow">
            <span className="flow-pill">Public feedback sources</span>
            <span className="flow-arrow">→</span>
            <span className="flow-pill">Collectors / pipeline</span>
            <span className="flow-arrow">→</span>
            <span className="flow-pill">Gemini structuring</span>
            <span className="flow-arrow">→</span>
            <span className="flow-pill">OST snapshot / Sheets</span>
            <span className="flow-arrow">→</span>
            <span className="flow-pill">Discovery Dashboard</span>
            <span className="flow-arrow" style={{opacity:0.5}}>⇢</span>
            <span className="flow-pill dashed">Product hypothesis</span>
            <span className="flow-arrow">→</span>
            <span className="flow-pill">Rule-based Planner MVP</span>
            <span className="flow-arrow">→</span>
            <span className="flow-pill">Apps Script / Sheets</span>
          </div>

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
            <dl>
              <dt>Technology</dt><dd>{arch.tech}</dd>
              <dt>Input / Output</dt><dd>{arch.io}</dd>
              <dt>Notes</dt><dd>{arch.notes}</dd>
            </dl>
          </div>

          {show(['tech']) && (
          <div className="card card-pad" style={{marginTop:24}}>
            <h3 style={{fontSize:18, fontWeight:800, marginBottom:12}}>AI evaluation &amp; responsible AI (proposed framework)</h3>
            <div className="grid-2">
              <ul className="list-check">
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Grounding:</strong> Discovery Q&A should cite evidence from the snapshot/sheet; measure unsupported-claim rate.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Extraction quality:</strong> Track precision/recall for theme/opportunity labeling on a sampled, human-reviewed set.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Hallucination/drift:</strong> Monitor "no evidence" responses, schema validity, and duplicate/contradictory signals.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Privacy:</strong> Do not send PII/secrets to LLMs; redact/mask before processing; least-privilege access to sheets.</span></li>
              </ul>
              <ul className="list-check">
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Cost &amp; latency:</strong> Track tokens/cost per run and pipeline latency; cap retries and batch safely.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Human oversight:</strong> PM reviews priority decisions; AI assists synthesis, not final accountability.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Fallbacks:</strong> Use cached snapshot when live fetch fails; rule-based planner works without AI.</span></li>
                <li><ShieldCheck size={16} className="ic"/><span><strong style={{color:'var(--ink)'}}>Status:</strong> This is a proposed evaluation framework for the case study; no automated eval metrics are published in the repos.</span></li>
              </ul>
            </div>
          </div>
          )}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section section-anchor" id="about" style={{paddingTop:0}}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">About Aditya</span>
            <h2 className="section-title">Built by <span className="grad">Aditya Kumar</span></h2>
            <p className="section-lead">Aspiring AI Product Manager focused on turning real user problems into practical, measurable AI-powered products.</p>
          </div>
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
                <div className="about-fact"><span className="k">This project</span><span className="v">Independent case study built to connect customer discovery (VoC + AI synthesis) to a testable MVP (rule-based planner) with clear metrics.</span></div>
                <div className="about-fact"><span className="k">Open to</span><span className="v">{config.author.openTo}</span></div>
              </div>
            </div>
          </div>
          <div className="callout callout-warn" style={{marginTop:20}}>
            <strong>Disclosure:</strong> This is an independent portfolio case study created by Aditya Kumar. It uses Urban Company as a product context for demonstration purposes and is not affiliated with, endorsed by, or sponsored by Urban Company.
          </div>
        </div>
      </section>

      {/* CTA */}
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
