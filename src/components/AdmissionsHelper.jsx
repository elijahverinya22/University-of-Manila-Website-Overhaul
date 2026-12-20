import { Fragment, useEffect, useRef, useState } from 'react'
import { applicantTypes, admissionSteps, scholarships, tuitionRange } from '../data/content.js'
import { catalog, additionalGrants, admissionPolicies } from '../data/explore.js'
import { scholarshipsOverview } from '../data/scholarships.js'
import { useSaved } from '../hooks/useSaved.js'
import { Icon, PageTitle, Modal, Reveal, SlidingTabs } from './UI.jsx'

const steps=['Applicant','Checklist','Tuition & Aid','Review']
const peso=n=>'₱'+n.toLocaleString('en-PH')
const range=percent=>[tuitionRange.min,tuitionRange.max].map(n=>peso(Math.round(n*(100-percent)/100))).join(' – ')
const blank={typeId:'freshman',checked:{},perks:[],choice:'',step:0}

function Aid({matches,toggle,summary}){
  const [example,setExample]=useState('')
  const [showGrants,setShowGrants]=useState(false)
  return <div className="aid">
    <div>
      <h2>{summary?'Possible Scholarships':'Find Possible Scholarships'}</h2>
      {!summary && <p>Select all that apply. Final eligibility and award amounts are determined by the Scholarship Committee.</p>}
      {!matches.length && summary && <p>No options selected.</p>}
      <div className="benefits">
        {(summary?matches:scholarships).map(s=><Fragment key={s.id}>
          {!summary && <button className="pick" onClick={()=>{toggle(s.id);if(example===s.id)setExample('')}}
            aria-pressed={matches.includes(s)}>
            <Icon name={matches.includes(s)?'check':'plus'} size={17}/>{s.q}
          </button>}
          {matches.includes(s) && <article className="award">
            <strong>{s.name}</strong><p>{s.benefit}</p>
            {!summary && s.pct!=null && <>
              <button className="text-btn" aria-expanded={example===s.id}
                onClick={()=>setExample(example===s.id?'':s.id)}>
                {example===s.id?'Hide calculation':'Preview '+s.pct+'% discount'}
              </button>
              {example===s.id && <p role="status">With a {s.pct}% discount, estimated tuition is <b>{s.pct===100?'₱0':range(s.pct)}</b>. Other fees may still apply. This example uses one award only.</p>}
            </>}
          </article>}
        </Fragment>)}
      </div>
    </div>
    <aside className="cost">
      <div className="eyebrow">Tuition per semester</div><strong>{range(0)}</strong>
      <p>Approximate range for most undergraduate programs. Actual tuition and miscellaneous fees vary by program.</p>
      <div className="cost-links">
        <button type="button" className="link-inline" onClick={()=>setShowGrants(true)}>View All Scholarships & Grants</button>
        <a href="#directory/1">Ask Accounting →</a>
      </div>
    </aside>
    {showGrants && <Modal title="Scholarships & Special Grants" close={()=>setShowGrants(false)}>
      <p>Additional grants administered by the University of Manila Scholarship Committee:</p>
      <div className="policy-list">
        {additionalGrants.map(g=><article className="policy-group" key={g.name}>
          <h3>{g.name}</h3><p>{g.benefit}</p>
        </article>)}
      </div>
      <div className="actions">
        <a className="btn btn-solid" href="#directory/0">Contact Registrar & Scholarships <Icon/></a>
      </div>
    </Modal>}
  </div>
}

export default function AdmissionsHelper({initial,tuitionOnly}){
  const [saved,setSaved,persisted]=useSaved('um-admissions-v1',blank)
  const [direction,setDirection]=useState(0)
  const [reset,setReset]=useState(false)
  const [showPolicy,setShowPolicy]=useState(false)
  const data={...blank,...saved}
  const {step,choice,perks,checked}=data
  const type=applicantTypes.find(a=>a.id===data.typeId)??applicantTypes[0]
  const done=checked[type.id]||[]
  const matches=scholarships.filter(s=>perks.includes(s.id))
  const program=catalog.find(p=>p.id===choice)
  const heading=useRef(null)
  const patch=values=>setSaved(prev=>({...prev,...values}))
  const toggle=(list,v)=>list.includes(v)?list.filter(i=>i!==v):[...list,v]
  const change=next=>{setDirection(Math.sign(next-step));patch({step:next});heading.current?.focus();window.scrollTo({top:0,behavior:'instant'})}
  useEffect(()=>{
    const target=catalog.find(p=>p.id===initial)
    if(target){
      // Apply the deep link once so reloading cannot undo a new choice or reset.
      history.replaceState(history.state, "", "#admissions")
      setSaved(prev=>({...prev,step:0,choice:target.id,typeId:target.graduate?'graduate':prev.typeId==='graduate'?'freshman':prev.typeId||'freshman'}))
    }
  },[initial,setSaved])
  const [schTab,setSchTab]=useState('new-student')
  const aid=<Aid matches={matches} toggle={id=>patch({perks:toggle(perks,id)})} summary={!tuitionOnly&&step===3}/>
  if(tuitionOnly)return <section className="page scholarships-page inst-page">
    <div className="sch-hero">
      <div className="sch-hero-copy">
        <PageTitle title="Tuition & Scholarships" />
        <p className="sch-intro">{scholarshipsOverview.intro}</p>
        <div className="actions" style={{marginTop:22}}>
          <a className="btn btn-solid" href="#admissions">Open Admission Planner <Icon/></a>
          <a className="btn btn-ghost" href="#directory/0">Registrar &amp; Scholarships Office</a>
        </div>
      </div>
      <aside className="cost cost-showcase">
        <div className="eyebrow">Tuition per semester</div><strong>{range(0)}</strong>
        <p>Approximate range for many programs, with flexible payment options and over 100 years of educational excellence.</p>
        <div className="cost-links">
          <button type="button" className="link-inline" onClick={()=>document.getElementById('scholarship-estimator')?.scrollIntoView({behavior:'smooth'})}>Check Your Possible Discounts →</button>
          <a href="#directory/1">Ask Accounting →</a>
        </div>
      </aside>
    </div>

    <div className="sch-programs-section">
      <SlidingTabs
        tabs={scholarshipsOverview.tabs}
        active={schTab}
        onChange={setSchTab}
        label="Scholarship categories"
      />

      <div className="cp-tabpanel" role="tabpanel" key={schTab}>
        {schTab==='new-student' && <div>
          <h2>{scholarshipsOverview.newStudent.heading}</h2>
          <Reveal className="sch-card-grid cols-2 reveal-stagger">
            {scholarshipsOverview.newStudent.items.map(it=><article className="sch-card" key={it.title}>
              <span className="cp-duration-pill">{it.award}</span>
              <h3>{it.title}</h3>
              <p>{it.detail}</p>
            </article>)}
          </Reveal>
          <p className="sch-note">{scholarshipsOverview.newStudent.note}</p>
        </div>}

        {schTab==='term' && <div>
          <h2>{scholarshipsOverview.termScholarships.heading}</h2>
          <p className="sch-section-lede">{scholarshipsOverview.termScholarships.intro}</p>
          <div className="sch-metrics-band">
            <div className="sch-metric-group">
              <span className="eyebrow">Grade Brackets</span>
              <div className="sch-brackets">
                {scholarshipsOverview.termScholarships.brackets.map(b=><div className="sch-stat-card" key={b.range}>
                  <strong>{b.range}</strong><span>{b.label}</span>
                </div>)}
              </div>
            </div>
            <div className="sch-metric-group">
              <span className="eyebrow">Evaluation Weights</span>
              <div className="sch-weights">
                {scholarshipsOverview.termScholarships.weights.map(w=>{
                  const pct = parseFloat(String(w.value).replace(/[^\d.]/g,'')) || 0
                  return <div className="sch-stat-card is-weight" key={w.label}>
                    <strong>{w.value}</strong>
                    <span>{w.label}</span>
                    <div className="sch-weight-bar" aria-hidden="true">
                      <i style={{transform:`scaleX(${Math.min(1, pct / 100)})`}}/>
                    </div>
                  </div>
                })}
              </div>
            </div>
          </div>
          <h3 className="sch-subhead">Criteria</h3>
          <ol className="cp-rule-grid">
            {scholarshipsOverview.termScholarships.criteria.map((c,i)=><li className="cp-rule-item" key={i}>
              <span className="cp-rule-num">{String(i+1).padStart(2,'0')}</span>
              <p>{c}</p>
            </li>)}
          </ol>
        </div>}

        {schTab==='other' && <div>
          <h2>Other Scholarships &amp; Grants</h2>
          <Reveal className="sch-card-grid cols-3 reveal-stagger">
            {scholarshipsOverview.otherScholarships.map(it=><article className="sch-card" key={it.title}>
              <span className="cp-duration-pill">{it.benefit}</span>
              <h3>{it.title}</h3>
              <p>{it.detail}</p>
            </article>)}
          </Reveal>
        </div>}

        {schTab==='discounts' && <div>
          <h2>Tuition Discounts</h2>
          <Reveal className="sch-card-grid cols-3 reveal-stagger">
            {scholarshipsOverview.discounts.map(it=><article className="sch-card is-discount" key={it.title}>
              <strong className="sch-discount-rate">{it.rate}</strong>
              <span className="sch-discount-rule" aria-hidden="true"/>
              <h3>{it.title}</h3>
              <p>{it.detail}</p>
            </article>)}
          </Reveal>
        </div>}

        {schTab==='incentives' && <div>
          <h2>{scholarshipsOverview.incentives.heading}</h2>
          <p className="sch-section-lede">{scholarshipsOverview.incentives.description}</p>
          <Reveal className="sch-card-grid cols-2 reveal-stagger">
            {scholarshipsOverview.incentives.highlights.map((h,i)=><article className="sch-card" key={h.label}>
              <span className="cp-program-num">0{i+1}</span>
              <h3>{h.label}</h3>
              <p>{h.detail}</p>
            </article>)}
          </Reveal>
        </div>}
      </div>
    </div>

    <div className="inst-band inst-band-parchment sch-estimator-band" id="scholarship-estimator">
      {aid}
    </div>

    <div className="inst-band inst-band-pine sch-recognition inst-block-flush">
      <div className="sch-recognition-grid">
        <div>
          <span className="eyebrow">Quality Assurance</span>
          <h2>Level IV Accredited Programs</h2>
          <p>{scholarshipsOverview.recognition.intro}</p>
          <div className="sch-seals">
            {scholarshipsOverview.recognition.seals.map(s=><figure className="sch-seal" key={s.title}>
              <span className="sch-seal-plate"><img src={s.badge} alt={s.title}/></span>
              <figcaption>{s.title}</figcaption>
            </figure>)}
          </div>
        </div>
        <div className="sch-prc-panel is-dark">
          <span className="eyebrow">Licensure Excellence</span>
          <h3>{scholarshipsOverview.recognition.prcTitle}</h3>
          <p>{scholarshipsOverview.recognition.prcSummary}</p>
          <div className="sch-prc-list">
            {scholarshipsOverview.recognition.prcResults.map(r=><div className="sch-prc-row" key={r.period}>
              <strong>{r.rank}</strong>
              <div><span>{r.period}</span><small>{r.bracket}</small></div>
              <b>{r.rate}</b>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </section>

  const checklist=<div className="documents">
    <div className="split"><h2>{type.label} Requirements</h2>
      <strong role="status">{done.length} of {type.requirements.length} ready</strong></div>
    <progress className="sr-only" value={done.length} max={type.requirements.length} aria-label="Checklist completion"/>
    <div className="check-track" aria-hidden="true"><i style={{transform:'scaleX('+done.length/type.requirements.length+')'}}/></div>
    {type.requirements.map((r,i)=><label className="requirement" key={r}>
      <span className="check-box"><input type="checkbox" checked={done.includes(i)} onChange={()=>patch({checked:{...checked,[type.id]:toggle(done,i)}})}/><Icon name="check" size={17}/></span>{r}</label>)}
    {type.notes.map(n=><p key={n} className="note">{n}</p>)}
    {done.length===type.requirements.length && <p className="celebrate" role="status"><Icon name="check"/> Checklist complete. Bring your documents to the Admissions Office to proceed with enrollment.</p>}
  </div>
  return <section className="page planner">
    <div ref={heading} tabIndex={-1}><PageTitle title="Admission Planner" /></div>
    <div className="split save-status"><span role="status">{persisted?'Progress saved on this device':'Storage unavailable. Print your checklist before leaving.'}</span>
      <button className="text-btn" onClick={()=>setReset(true)}>Reset Plan</button></div>
    <nav className="planner-nav" aria-label="Planning steps" style={{'--step':(step+1)/steps.length}}>
      {steps.map((s,i)=><button key={s} aria-current={step===i?'step':undefined} onClick={()=>change(i)}><b>{(i===1 ? done.length===type.requirements.length : i<step) && i!==step
        ? <Icon name="check" size={18}/> : i+1}</b>{s}</button>)}
    </nav>
    <div key={step} className="planner-step" style={{'--slide':direction*12+'px'}}>
    {step===0 && <div className="profile">
      <fieldset><legend>Which describes you?</legend>
        {applicantTypes.map(t=><label key={t.id}><input type="radio" name="applicant" checked={type===t}
          onChange={()=>patch({typeId:t.id,choice:(t.id==='graduate')===program?.graduate?choice:''})}/>
          <span><strong>{t.label}</strong><small>{t.blurb}</small></span></label>)}</fieldset>
      <div><label className="select-label">Preferred college or program
        <select value={choice} onChange={e=>patch({choice:e.target.value})}><option value="">Still deciding</option>
          {catalog.filter(p=>type.id==='graduate'?p.graduate:p.college).map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select>
        </label><a href="#colleges">Explore Colleges & Schools</a> · <a href="#directory/7">Basic Education Inquiries</a>
        <h2>UM Admission Process</h2>
        <ol className="adm-steps-rail">
          {admissionSteps.map((s, i)=><li key={s}><span className="adm-step-num" aria-hidden="true">{i+1}</span><span>{s}</span></li>)}
        </ol>
        <button type="button" className="text-btn" onClick={()=>setShowPolicy(true)}>Read Admissions & Enrollment Policies <Icon/></button>
      </div>
    </div>}
    {step===1 && checklist}
    {step===2 && aid}
    {step===3 && <div className="review">
      <h2>Your plan · {program?.name||'Program undecided'}</h2>{checklist}{aid}
      <p>Bring a copy of this plan to the Admissions Office. Deadlines, program requirements, and final fee assessments are set by the Registrar and Accounting Office.</p>
      <div className="actions"><button className="btn btn-solid" onClick={()=>window.print()}>Print / Save PDF</button>
        <button type="button" className="btn btn-ghost" onClick={()=>setShowPolicy(true)}>Admissions Policies</button>
        <a href="#directory/0">Contact the Registrar</a></div>
    </div>}
    </div>
    <div className="planner-controls split">
      {step>0?<button className="text-btn" onClick={()=>change(step-1)}><Icon name="left"/> Back</button>:<span/>}
      {step<3 && <button className="btn btn-solid" onClick={()=>change(step+1)}>{['View Checklist','Explore Tuition','Review Plan'][step]} <Icon/></button>}
    </div>
    {showPolicy && <Modal title="Admissions & Enrollment Policies" close={()=>setShowPolicy(false)}>
      <div className="policy-list">
        {admissionPolicies.map(sec=><article className="policy-group" key={sec.code}>
          <h3><span>{sec.code}</span> {sec.title}</h3>
          <ul>{sec.points.map(pt=><li key={pt}>{pt}</li>)}</ul>
        </article>)}
      </div>
      <div className="actions">
        <a className="btn btn-solid" href="#contact">Visit Admissions Office <Icon/></a>
      </div>
    </Modal>}
    {reset && <Modal title="Reset your plan?" close={()=>setReset(false)}>
      <p>This clears all saved checklists, program choice and scholarship selections on this device.</p>
      <div className="actions"><button className="btn btn-ghost" onClick={()=>setReset(false)}>Cancel</button>
        <button className="btn btn-solid" onClick={()=>{setSaved(blank);setReset(false);window.scrollTo(0,0)}}>Reset plan</button></div>
    </Modal>}
  </section>
}
