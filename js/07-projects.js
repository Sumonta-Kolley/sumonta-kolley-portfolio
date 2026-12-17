/* ===== React projects section ===== */
function ProjectsSection(){
  const h=React.createElement;
  const [pf,setPf]=React.useState('all');
  const rootRef=React.useRef(null);

  const counts=React.useMemo(()=>{
    const map={all:PROJECTS.length};
    PROJECTS.forEach(p=>{map[p.cat]=(map[p.cat]||0)+1;});
    return map;
  },[]);

  const sections=React.useMemo(()=>{
    const cats=pf==='all'?PCAT.filter(([k])=>k!=='all'):PCAT.filter(([k])=>k===pf);
    return cats.map(([k,label])=>({
      key:k,
      label,
      items:PROJECTS.map((p,i)=>({p,i})).filter(o=>o.p.cat===k)
    })).filter(sec=>sec.items.length>0);
  },[pf]);

  React.useEffect(()=>{
    bindCards();
    observeReveals(rootRef.current);
  },[pf]);

  return h('div',{ref:rootRef},
    h('div',{className:'pills',id:'pf','data-reveal':'right'},
      PCAT.map(([k,l])=>h('button',{
        key:k,
        type:'button',
        className:`pill ${k===pf?'on':''}`,
        onClick:()=>setPf(k)
      },
        h('span',null,l),
        h('span',{className:'tab-cnt mono'},counts[k]||0)
      ))
    ),
    h('div',{className:'proj-sections',id:'pg2'},
      sections.map(sec=>h('div',{key:sec.key,className:'proj-group'},
        h('div',{className:'proj-group-head','data-reveal':'left'},
          h('h3',{className:'proj-group-title'},sec.label),
          h('span',{className:'proj-group-cnt mono'},`${sec.items.length} ${sec.items.length===1?'project':'projects'}`)
        ),
        h('div',{className:'pgrid'},
          sec.items.map(({p,i},idx)=>h('article',{
            key:p.t,
            className:'card pc tilt',
            'data-reveal':idx%2===0?'left':'right',
            tabIndex:0,
            onClick:()=>openP(i),
            onKeyDown:e=>{
              if(e.key==='Enter'||e.key===' '){
                e.preventDefault();
                openP(i);
              }
            }
          },
            h('div',{className:'pc-head'},
              p.fl?h('span',{className:'chip pc-flag'},'★ Flagship'):null
            ),
            h('svg',{
              viewBox:'0 0 380 100',
              dangerouslySetInnerHTML:{__html:vizInner(p.viz)}
            }),
            h('h3',{style:{fontSize:'1.15rem',marginBottom:'8px'}},p.t),
            h('p',{className:'mu',style:{fontSize:'.9rem',marginBottom:'14px'}},p.hl[0]),
            h('div',{className:'pc-tags'},
              p.st.map(s=>h('span',{key:s,className:'chip'},
                h(SkillSvg,{name:s}),
                h('span',null,s)
              ))
            )
          ))
        )
      ))
    )
  );
}

let projectsRoot=null;
function renderP(){
  const host=$('#projects-root');
  if(!host||!window.React||!window.ReactDOM)return;
  if(!projectsRoot)projectsRoot=ReactDOM.createRoot(host);
  ReactDOM.flushSync(()=>projectsRoot.render(React.createElement(ProjectsSection)));
}

function openP(i){
  const p=PROJECTS[i];
  const catPair=PCAT.find(c=>c[0]==p.cat);
  openM(
    `<div class="eyebrow">${p.fl?'★ Flagship · ':''}${esc(catPair?catPair[1]:p.cat)}</div>`+
    `<h2 style="font-size:1.8rem;margin-right:40px">${esc(p.t)}</h2>`+
    `<div class="card" style="padding:14px;margin:14px 0">${viz(p.viz)}</div>`+
    `<b class="dsp">Architecture / Approach</b><p class="mu" style="margin:6px 0 14px">${esc(p.arch)}</p>`+
    `<b class="dsp">Guardrails &amp; Highlights</b><ul>${p.hl.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>`+
    `<b class="dsp">Tech Stack</b><div class="pc-tags" style="margin:6px 0 18px;padding-top:0">${p.st.map(s=>`<span class="chip">${skillLogo(s)}<span>${esc(s)}</span></span>`).join('')}</div>`+
    `<a class="btn p" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer"><i data-lucide="github" width="16"></i>View on GitHub</a>`
  );
}