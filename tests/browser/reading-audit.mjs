export function readingAudit() {
  const issues=[];
  const roots=[...document.querySelectorAll('.reading-surface, nav.home-surface, footer.home-surface, .utility-dock')];
  const all=[...new Set(roots.flatMap(el=>[el,...el.querySelectorAll('*')]))];
  const rgb=s=>(s.match(/[\d.]+/g)||[]).map(Number);
  const lum=c=>c.slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4}).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
  for(const el of all){
    const s=getComputedStyle(el),name=el.id||el.getAttribute('class')||el.tagName;
    if(!el.getClientRects().length||s.display==='none'||s.visibility==='hidden')continue;
    for(const pseudo of [null,'::before','::after']){
      const st=getComputedStyle(el,pseudo);
      if(pseudo&&(st.content==='none'||st.content==='normal'))continue;
      if(st.boxShadow!=='none')issues.push([name,pseudo,'shadow',st.boxShadow]);
      if(st.backdropFilter&&st.backdropFilter!=='none')issues.push([name,pseudo,'backdrop']);
      if(st.animationName!=='none'&&st.animationIterationCount.split(',').some(v=>v.trim()==='infinite'))issues.push([name,pseudo,'infinite']);
    }
    const text=[...el.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
    if(!text&&el.tagName!=='TEXTAREA')continue;
    if(parseFloat(s.fontSize)<12)issues.push([name,'font',s.fontSize]);
    if(parseFloat(s.letterSpacing)>parseFloat(s.fontSize)*.04+.01)issues.push([name,'spacing',s.letterSpacing]);
    let opacity=1,bg=null;
    for(let n=el;n;n=n.parentElement){const st=getComputedStyle(n);opacity*=Number(st.opacity);const c=rgb(st.backgroundColor);if(!bg&&(c.length===3||c[3]===1))bg=c;}
    if(opacity<.6)issues.push([name,'opacity',opacity]);
    const fg=rgb(el.tagName.toLowerCase()==='text'?s.fill:s.color);bg||=[13,27,42];
    const a=(fg[3]??1)*opacity;const blend=fg.slice(0,3).map((v,i)=>v*a+bg[i]*(1-a));
    const [l,h]=[lum(blend),lum(bg)].sort((a,b)=>a-b);
    if((h+.05)/(l+.05)<4.5)issues.push([name,'contrast',(h+.05)/(l+.05)]);
    const rect=el.getBoundingClientRect();
    if(rect.left< -1||rect.right>innerWidth+1)issues.push([name,'horizontal clipping',rect.left,rect.right]);
  }
  return {issues,width:document.documentElement.scrollWidth};
}
