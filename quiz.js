// The quiz itself. Lore is in lore.js, questions are in questions.js.
{
const $=i=>document.getElementById(i), esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'), still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const G=Q.length/3, STORY=9, N=STORY+F.length, art=k=>`images/${k}.webp`, face=k=>`images/${k}-face.webp`;
let ans=[], notes={}, at=-1, name='', aff='', fai='', fresh=false, set=null, seen=[];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// A new quiz: three groups of story questions, none from the last quiz, with questions and answers in a new order.
function deal(){
  const g=mix([...Array(G).keys()].filter(i=>!seen.includes(i))).slice(0,3); seen=g;
  const q=mix(g.flatMap(i=>[i*3,i*3+1,i*3+2]));
  return {q,f:F.map(f=>Math.random()*f.v.length|0),p:q.map(i=>mix([...Q[i][1].keys()]).join(''))};
}
const fits=(x,k)=>x[1].split(' ').includes(k)?3:x[2].split(' ').includes(k)?1.5:0;
const push=(af,k,fa=fai)=>journey.lean('people',k,{aether:af,faith:fa});
// Ties resolve by the answers given, not by a fixed order.
function tie(a,k){const n=K.indexOf(k);let h=n*31+7;a.slice(0,STORY).forEach((v,i)=>h=(h*17+v*(i+3)+n*5)%997);return h}
function tally(a,st=set,af=aff,fa=fai){
  const s=Object.fromEntries(K.map(k=>[k,push(af,k,fa)])), cards=[]; let win=null;
  const rank=()=>[...K].sort((x,y)=>s[y]-s[x]||tie(a,x)-tie(a,y));
  for(let i=0;i<N;i++){
    if(i<STORY){ if(a[i]==null)break; const x=Q[st.q[i]][1][a[i]]; K.forEach(k=>s[k]+=fits(x,k)) }
    else { const f=F[i-STORY], c=rank().slice(0,f.k).sort((x,y)=>tie(a,x)*7%31-tie(a,y)*7%31||tie(a,x)-tie(a,y)); cards[i]=c;
      if(a[i]==null)break; s[c[a[i]]]+=f.p;
      // The last question decides: whoever is chosen there comes first.
      if(i==N-1){win=c[a[i]];s[win]=Math.max(s[win],...K.filter(k=>k!=win).map(k=>s[k]+.5))} }
  }
  const order=rank(); if(win){order.splice(order.indexOf(win),1);order.unshift(win)}
  const max=st.q.length/3*6+F.reduce((n,f)=>n+f.p,0);
  return {s,order,win,cards,pct:k=>Math.min(100,Math.round(s[k]/(max+push(af,k,fa))*100))};
}
window.culture={tally,deal,push,Q,F,K};

const state=()=>({ans,notes,at,name,aff,fai,set,seen});
function save(){try{localStorage.setItem('aeterno-culture',JSON.stringify(state()))}catch{}}
function show(id){for(const x of['intro','quiz','wait','res'])$(x).hidden=x!=id;scrollTo(0,0);$('t-'+id).focus({preventScroll:true})}
function tint(o){const r=document.documentElement.style;r.setProperty('--a',L[o[0]].g);r.setProperty('--b',L[o[1]].g)}
const title=i=>i<STORY?Q[set.q[i]][0]:F[i-STORY].v[set.f[i-STORY]].q;
const kind=k=>L[k].sp=='Human'?'A human culture':L[k].sp==L[k].n.replace(/^The /,'')?'One of the ten peoples':`A people of the ${L[k].sp}`;

// ---- Portrait wall, on the intro and before the result
const wall=(id,big)=>{$(id).innerHTML=K.map(k=>`<i data-k="${k}" style="background-image:url(${face(k)});--c:${L[k].g}"></i>`).join('')+`<div class="big" style="--c:${L[big].g}"><img src="${face(big)}" class="on" alt=""><img alt=""><b>${L[big].n}</b></div>`};
function feature(id,k){
  const w=$(id), b=w.querySelector('.big'), [x,y]=b.querySelectorAll('img'), on=x.classList.contains('on')?x:y, off=on==x?y:x;
  off.src=face(k); off.classList.add('on'); on.classList.remove('on'); b.querySelector('b').textContent=L[k].n; b.style.setProperty('--c',L[k].g);
  w.querySelectorAll('i.lit').forEach(i=>i.classList.remove('lit')); w.querySelector(`[data-k=${k}]`).classList.add('lit');
}
const start=mix(K); wall('faces',start[0]); $('faces').querySelector(`[data-k=${start[0]}]`).classList.add('lit');
if(!still){let n=0;setInterval(()=>{if(!$('intro').hidden&&!document.hidden){const k=start[++n%21];feature('faces',k);tint([k,start[(n+1)%21]])}},2400)}

// ---- Questions
function ask(){
  const t=tally(ans.slice(0,at)), fin=at>=STORY;
  const o=fin?t.cards[at].map((k,i)=>[i,F[at-STORY].v[set.f[at-STORY]].a[k]]):[...set.p[at]].map(i=>[+i,Q[set.q[at]][1][i][0]]);
  const h=$('t-quiz'); h.textContent=title(at); h.classList.remove('go'); void h.offsetWidth; h.classList.add('go');
  $('count').textContent=`Question ${at+1} of ${N}`; $('stage').textContent=at==N-1?'Choosing your people':fin?'Narrowing it down':'Finding your leanings';
  $('bar').setAttribute('aria-valuemax',N); $('bar').setAttribute('aria-valuenow',at); $('bar').firstElementChild.style.clipPath=`inset(0 ${100-at/N*100}% 0 0)`;
  $('opts').innerHTML=o.map(([v,x])=>`<label class="opt"><input type="radio" name="a" id="a${v}" value="${v}"${ans[at]===v?' checked':''}><span>${esc(x)}</span></label>`).join('');
  $('note').value=notes[at]||''; $('need').textContent=''; dis();
  $('next').textContent=at==N-1?'See my people':'Continue';
  if(at>2)tint(t.order); show('quiz'); save();
}
function dis(){$('next').setAttribute('aria-disabled',ans[at]==null)}

// ---- The reveal: portraits go dark one by one, from furthest to closest.
let timers=[];
function reveal(){
  if(still)return result();
  const o=tally(ans).order; tint(o); save(); wall('spin',o[20]); $('spin').querySelector('b').textContent=''; show('wait');
  new Image().src=art(o[0]);
  timers=[...o].reverse().map((k,i)=>setTimeout(()=>{if(i<20){$('spin').querySelector(`[data-k=${k}]`).classList.add('out');if(i>13)feature('spin',o[20-i-1]);kick(1)}else{feature('spin',k);kick(5)}},300+i*140));
  timers.push(setTimeout(result,4300));
}

// ---- The result
let last=null;
const HUMAN='Your culture is where you were raised, not a bloodline. With your DM\u2019s approval, someone raised among another people may take that culture instead.';
function affinity(k){
  const e=L[k], x=AFF[aff]; if(!x)return null;
  const t=x.ties[k], names=Object.keys(x.ties).map(i=>L[i].n.replace(/^The /,'the ')), body=[];
  body.push(t?(k=='empire'&&HOUSE[aff]?`Among the Empire Abantu, each Imperial House carries one element. ${t[0].toUpperCase()+t.slice(1)}, so you may be a child of House ${HOUSE[aff]}.`:`It is a natural fit here: ${t}.`)
    :k=='empire'&&aff=='lumen'?'In the Empire, Lumen belongs to the Dragon\u2019s own seat, which has stood empty for generations. A child who carries it would be a miracle, or a threat.'
    :`${x.n} is not what people expect from ${e.n.replace(/^The /,'the ')}. Were you prized for it, feared for it, or told to hide it?`);
  body.push(`${x.n} gave a small push toward ${names.slice(0,-1).join(', ')}${names.length>1?' and ':''}${names.at(-1)}.`);
  return {title:`Your affinity: ${x.n}, ${x.tag}`,body,g:x.g};
}
function facts(e){return [[`What you believe: ${e.creed[0]}`,e.creed[1]],['How others see you',e.seen],['How you look',e.look],['What you wear',e.dress]]}
// What a people gives its children: [heading, main line, detail]
const gifts=k=>{const g=GIFT[k];return [['Languages',tongues(k),`${/^Common( and (?!the)[^,]+)?\.$/.test(L[k].lang)?'':L[k].lang+' '}${g.more}${g.rare?' This counts as a rare language, and it takes the place of one standard language.':''}`],['Tool proficiency',g.tool+'.','Your people taught you this trade, or you picked it up by watching.'],[`Once per Long Rest: ${g.name}`,g.text,'']]};
function result(){
  timers.forEach(clearTimeout);
  const r=tally(ans), k=r.win, e=L[k], subs=r.order.slice(1,4), who=name.trim(), af=affinity(k); tint(r.order);
  $('for').textContent=who?`The people who would claim ${who}`:'The people who would claim you';
  $('t-res').textContent=`${e.n}, ${e.t}`; $('kin').textContent=kind(k); $('read').textContent=e.r; $('quote').textContent=`\u201c${e.q[0]}\u201d`; $('by').textContent=e.q[1];
  $('art').src=art(k); $('art').alt=`Sketchbook page of the ${e.n.replace(/^The /,'')}: ${e.look}`; $('bigart').src=art(k); $('bigart').alt=$('art').alt;
  $('gifts').innerHTML=gifts(k).map(([t,x,d],i)=>`<div class="box${i==2?' hot':''}"><h3>${t}</h3><p>${i<2?`<b>${x}</b>`:x}</p>${d?`<p class="small" style="color:var(--soft)">${d}</p>`:''}</div>`).join(''); $('rule').textContent=RULE;
  $('hist').textContent=e.hist; $('how').textContent=e.names.how; $('cls').textContent=e.cls;
  $('facts').innerHTML=facts(e).map(([t,x])=>`<div class="box"><h3>${t}</h3><p>${x}</p></div>`).join('')+(e.secret?`<div class="box hot"><h3>What only your people know</h3><p>${e.secret}</p></div>`:'');
  const nt=e.note||(e.sp=='Human'?HUMAN:''); $('dm').hidden=!nt; $('dm').innerHTML=nt?`<b>Talk to your DM</b><p>${nt}</p>`:'';
  const sample=NAME[k](); $('sample').textContent=sample; last={r,k,e,subs,who,af,sample,nt};
  $('another').onclick=()=>{let s;do s=NAME[k]();while(s==last.sample);$('sample').textContent=last.sample=s};
  $('asks').innerHTML=e.ask.map(x=>`<li>${x}</li>`).join('');
  $('affbox').innerHTML=af?`<h3 style="color:${af.g}">${af.title}</h3>${af.body.map(x=>`<p>${x}</p>`).join('')}`:`<h3>Do you know your Aether affinity?</h3><p>Everyone in Aeterno leans toward one element. <a href="https://pauldepew.github.io/Aether-Affinity/">Take the Aether Affinity quiz</a>, then choose \u201cChange my answers\u201d and press Back to add it here.</p>`;
  $('subs').innerHTML=subs.map(x=>`<div class="box" style="--c:${L[x].g}"><img src="${face(x)}" alt="" width="320" height="320"><h3>${L[x].n}</h3><p>${L[x].r.split('. ').slice(0,2).join('. ')}.</p><p class="small" style="color:var(--soft)">${kind(x)}. ${r.pct(x)}% match.</p></div>`).join('');
  $('rows').innerHTML=r.order.map((x,i)=>`<div class="row${i<4?' on':''}"><span>${L[x].n}</span><u><i style="width:${r.pct(x)}%;background:${L[x].g};animation-delay:${.2+i*.04}s"></i></u><span>${r.pct(x)}%</span></div>`).join('');
  const w=Object.keys(notes).map(Number).filter(i=>i<N&&notes[i]?.trim()).sort((a,b)=>a-b); last.w=w;
  $('words').hidden=!w.length; $('words').querySelector('dl').innerHTML=w.map(i=>`<dt>${esc(title(i))}</dt><dd>${esc(notes[i].trim())}</dd>`).join('');
  journey.put({people:k},fresh); if(w.length)journey.put({words:{people:w.map(i=>[title(i),notes[i].trim()])}},fresh); fresh=false;
  $('said').textContent=''; show('res'); save();
}
$('all').innerHTML=K.map(k=>{const e=L[k];return `<details><summary><img src="${face(k)}" alt="" loading="lazy" width="52" height="52"><span>${e.n}<small>${kind(k)}. ${e.t[0].toUpperCase()+e.t.slice(1)}</small></span></summary><div class="txt"><p>${e.hist}</p><p><b>${e.creed[0]}.</b> ${e.creed[1]}</p><p><b>Look and dress.</b> ${e.look} ${e.dress}</p><p><b>How others see them.</b> ${e.seen}</p><p><b>Languages.</b> ${tongues(k)} <b>Tool.</b> ${GIFT[k].tool}. <b>${GIFT[k].name}, once per Long Rest.</b> ${GIFT[k].text}</p><img src="${art(k)}" alt="Sketchbook page of the ${e.n.replace(/^The /,'')}" loading="lazy"></div></details>`}).join('');
$('copytxt').onclick=async()=>{
  const {r,k,e,subs,who,af,sample,nt,w}=last;
  const txt=[`${who?who+': ':''}${e.n}, ${e.t}`,kind(k),'',e.r,'',`Your history: ${e.hist}`,'',...facts(e).flatMap(([a,b])=>[`${a}. ${b}`]),...(e.secret?[`What only your people know: ${e.secret}`]:[]),'','What your people gave you:',...gifts(k).map(([a,b])=>`${a}. ${b}`),RULE,'',`Your name: ${e.names.how} For example: ${sample}.`,'',`Paths that come naturally: ${e.cls}`,'','Questions to bring your character to life:',...e.ask.map(x=>'- '+x),...(af?['',af.title,...af.body]:[]),...(nt?['',`Talk to your DM: ${nt}`]:[]),'',`Close to: ${subs.map(x=>`${L[x].n} (${r.pct(x)}%)`).join(', ')}`,...(w.length?['','In my own words:',...w.map(i=>`${title(i)}\n${notes[i].trim()}`)]:[])].join('\n');
  try{await navigator.clipboard.writeText(txt);$('said').textContent='Text copied. Paste it into a message to your DM.'}
  catch{$('said').textContent='Your browser blocked copying. Select the text on this page, or take a screenshot.'}
};

// ---- The result as one picture. Runs twice: once to find the height, once to paint.
const HEAD='"Goudy Bookletter 1911","Goudy Old Style",Georgia,serif', BODY='"Alegreya Sans",Candara,"Segoe UI",sans-serif';
function paint(x,H,pics){
  const {r,k,e,subs,who,af,sample,nt,w}=last, W=1200, M=64, INK='#f0ece4', SOFT='#c0bac2', FULL=W-2*M, CW=526, RX=W-M-CW;
  const text=(s,X,y,wd,font,lh,col=INK)=>{x.font=font;x.fillStyle=col;x.textBaseline='alphabetic';
    for(const para of String(s).split('\n')){let line='';
      for(let word of para.split(' ')){
        while(x.measureText(word).width>wd){let n=word.length;while(n>1&&x.measureText(word.slice(0,n)).width>wd)n--;if(line){x.fillText(line,X,y+lh*.75);y+=lh;line=''}x.fillText(word.slice(0,n),X,y+lh*.75);y+=lh;word=word.slice(n)}
        const t=line?line+' '+word:word; if(x.measureText(t).width>wd){x.fillText(line,X,y+lh*.75);y+=lh;line=word}else line=t}
      x.fillText(line,X,y+lh*.75);y+=lh}
    return y};
  const path=(X,y,wd,h,rad)=>{x.beginPath();x.roundRect?x.roundRect(X,y,wd,h,rad):x.rect(X,y,wd,h)};
  const frame=(X,y,wd,h,rad,fill,stroke,lw=2)=>{path(X,y,wd,h,rad);if(fill){x.fillStyle=fill;x.fill()}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke()}};
  const inset=(img,X,y,wd,h,rad,col)=>{x.save();path(X,y,wd,h,rad);x.clip();x.drawImage(img,X,y,wd,h);x.restore();frame(X,y,wd,h,rad,null,col,4)};
  const head=(s,X,y,wd=FULL,c=INK)=>text(s,X,y,wd,`38px ${HEAD}`,46,c);
  // A titled box. Measured with invisible ink first, so that boxes side by side match in height.
  const inner=(X,y,wd,t,lines,c)=>{y=text(t,X+24,y+20,wd-48,`29px ${HEAD}`,38,c||INK)+2;for(const[s,f,lh,cl]of lines)y=text(s,X+24,y,wd-48,f||`22px ${BODY}`,lh||31,cl)+4;return y+16};
  const size=(...a)=>{x.globalAlpha=0;const b=inner(...a);x.globalAlpha=1;return b-a[1]};
  const boxes=(y,list)=>{const h=Math.max(...list.map((b,i)=>size(list.length>1&&i?RX:M,y,list.length>1?CW:FULL,...b)));list.forEach((b,i)=>{const X=list.length>1&&i?RX:M,wd=list.length>1?CW:FULL;frame(X,y,wd,h,14,'#2c2b31',b[2]||'#625e6b');inner(X,y,wd,...b)});return y+h+18};
  x.fillStyle='#212024';x.fillRect(0,0,W,H);
  for(const [X,y,c] of[[80,40,e.g],[1130,760,L[subs[0]].g]]){const g=x.createRadialGradient(X,y,0,X,y,800);g.addColorStop(0,c+'44');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,W,H)}
  let y=text(who?`The people who would claim ${who}`:'The people who would claim you',M,64,CW-20,`24px ${BODY}`,34);
  y=text(`${e.n}, ${e.t}`,M,y+8,CW-20,`58px ${HEAD}`,64);
  y=text(kind(k),M,y+10,CW-20,`700 24px ${BODY}`,34,e.g);
  y=text(e.r,M,y+12,CW-20,`24px ${BODY}`,35);
  const qy=y+20; y=text(`\u201c${e.q[0]}\u201d`,M+20,qy,CW-40,`26px ${HEAD}`,34);y=text(e.q[1],M+20,y+2,CW-40,`19px ${BODY}`,27,SOFT);x.fillStyle=e.g;x.fillRect(M,qy,3,y-qy);
  const ph=CW*pics[0].naturalHeight/pics[0].naturalWidth; inset(pics[0],RX,70,CW,ph,16,e.g);
  y=Math.max(y,70+ph)+48;
  x.fillStyle='rgba(41,40,46,.9)';x.fillRect(0,y,W,H-y);x.fillStyle='#45424d';x.fillRect(0,y,W,2);
  y=head('What to know before you play',M,y+44)+14;
  y=boxes(y,[['Your history',[[e.hist]],e.g]]);
  const f=facts(e).map(([t,b])=>[t,[[b]]]); if(e.secret)f.push(['What only your people know',[[e.secret]],e.g]);
  for(let i=0;i<f.length;i+=2)y=boxes(y,f.slice(i,i+2));
  if(nt)y=boxes(y,[['Talk to your DM',[[nt]],e.g]]);
  y=head('What your people gave you',M,y+26)+14;
  const gf=gifts(k).map(([t,b,d],i)=>[t,[[b,i<2?`700 22px ${BODY}`:0],...(d?[[d,`19px ${BODY}`,27,SOFT]]:[])],i==2?e.g:0]);
  y=boxes(y,gf.slice(0,2));y=boxes(y,[gf[2]]);y=text(RULE,M,y-4,FULL,`19px ${BODY}`,27,SOFT)+18;
  y=boxes(y,[['Your name',[[e.names.how],[sample,`27px ${HEAD}`,36,e.g]]],['Paths that come naturally',[[e.cls],['None of this is a rule.',`19px ${BODY}`,27,SOFT]]]]);
  y=head('Questions to bring your character to life',M,y+26)+12;
  for(const q of e.ask){const y0=y;y=text(q,M+20,y+4,FULL-20,`23px ${BODY}`,33)+4;x.fillStyle=e.g;x.fillRect(M,y0,4,y-y0);y+=12}
  if(af)y=boxes(y+20,[[af.title,af.body.map(b=>[b]),af.g]]);
  y=head('Peoples close to you',M,y+26)+14;
  const cw=(FULL-48)/3; let low=y; subs.forEach((q,i)=>{const X=M+i*(cw+24);inset(pics[i+1],X,y,110,110,10,L[q].g);let z=text(L[q].n,X+126,y+2,cw-126,`27px ${HEAD}`,33,L[q].g);z=text(kind(q),X+126,z+2,cw-126,`19px ${BODY}`,26,SOFT);z=text(r.pct(q)+'% match',X+126,z,cw-126,`700 19px ${BODY}`,26);low=Math.max(low,z,y+110)});
  y=low+34;
  y=head('Your closest matches',M,y)+14;
  r.order.slice(0,8).forEach((q,i)=>{const X=i%2?RX:M,Y=y+(i>>1)*42,b=i<4?'700 ':'',p=r.pct(q);text(L[q].n,X,Y,210,`${b}22px ${BODY}`,32);frame(X+206,Y+8,250,18,9,'#403e47');if(p)frame(X+206,Y+8,Math.max(18,p*2.5),18,9,L[q].g);x.textAlign='right';text(p+'%',X+CW,Y,90,`${b}22px ${BODY}`,32);x.textAlign='left'});
  y+=4*42+30;
  if(w.length){y=head('In your own words',M,y)+8;for(const i of w){y=text(title(i),M,y+8,FULL,`700 23px ${BODY}`,32);y=text(notes[i].trim(),M,y,FULL,`23px ${BODY}`,32)+8}y+=22}
  x.fillStyle='#45424d';x.fillRect(M,y,FULL,2);
  return text('Find your people: pauldepew.github.io/Suggested-Culture-Aeterno',M,y+20,FULL,`21px ${BODY}`,30,SOFT)+34;
}
const pull=async src=>{const i=new Image();i.src=src;await i.decode();return i};
async function picture(){
  const pics=await Promise.all([art(last.k),...last.subs.map(face)].map(pull));
  await Promise.all([`64px ${HEAD}`,`25px ${BODY}`,`700 25px ${BODY}`].map(f=>document.fonts?.load(f).catch(()=>{})));
  const c=document.createElement('canvas'),x=c.getContext('2d'); c.width=c.height=1;
  const H=Math.ceil(paint(x,6000,pics)), z=Math.min(1.5,Math.sqrt(15e6/(1200*H)));
  c.width=1200*z;c.height=H*z;x.scale(z,z);x.imageSmoothingQuality='high';paint(x,H,pics);
  return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('no image')),'image/png'));
}
let file=null, url='';
async function copyImage(){
  const say=t=>$('shot').textContent=t; say('Making your image\u2026'); $('saveimg').hidden=$('shareimg').hidden=true; $('prev').hidden=true;
  $('dlg').open||$('dlg').showModal();
  const job=picture(); let put=null;
  // The clipboard must be asked during the click, so it is given the image as a promise.
  try{put=navigator.clipboard.write([new ClipboardItem({'image/png':job})]).then(()=>true,()=>false)}catch{}
  let b; try{b=await job}catch(err){console.error(err);say('This browser could not make the image. Use \u201cCopy as text\u201d instead.');return}
  file=new File([b],`aeterno-people-${last.k}.png`,{type:'image/png'}); URL.revokeObjectURL(url); url=URL.createObjectURL(b);
  const p=$('prev'); p.src=url; p.alt=`Your full result as an image: ${last.e.n}, ${last.e.t}.`; p.hidden=false;
  $('saveimg').href=url; $('saveimg').download=file.name; $('saveimg').hidden=false;
  try{$('shareimg').hidden=!navigator.canShare?.({files:[file]})}catch{}
  const ok=put&&await Promise.race([put,new Promise(r=>setTimeout(r,4000,false))]);
  say(ok?'Copied. Paste it into a chat or message, or save it below.':'Your browser did not allow copying. Save the image below, or press and hold it (right-click on a computer) to copy or save.');
}
$('copy').onclick=$('copy2').onclick=copyImage;
$('shareimg').onclick=()=>navigator.share({files:[file]}).catch(()=>{});
for(const [d,b] of[['dlg','closedlg'],['big','closebig']]){$(b).onclick=()=>$(d).close();$(d).onclick=x=>{if(x.target==$(d))$(d).close()}}
$('plate').onclick=()=>$('big').showModal();

// ---- Buttons and saving
// Before a quiz starts, take over whatever the other quizzes already know.
function sync(){if(at>=0||ans.length)return;const c=journey.now;if(c.who&&document.activeElement!=$('who')){name=c.who;$('who').value=name}aff=c.aether||'';fai=c.faith||'';$('aff').value=aff;$('fai').value=fai}
journey.onChange(sync);
function go(){sync();at<0?show('intro'):at>=N?result():ask()}
$('aff').innerHTML='<option value="">I do not know yet</option>'+Object.entries(AFF).map(([k,x])=>`<option value="${k}">${x.n}, ${x.tag}</option>`).join('');
$('aff').onchange=()=>{aff=$('aff').value;ans.length=Math.min(ans.length,STORY);save();journey.put({aether:aff})}; // the narrowing rounds depend on it
$('start').onclick=()=>{name=$('who').value;if(!set||!ans.length)set=deal();at=0;go()};
$('who').oninput=()=>{name=$('who').value;save();journey.put({who:name})};
$('fai').innerHTML=journey.options('faith');
$('fai').onchange=()=>{fai=$('fai').value;ans.length=Math.min(ans.length,STORY);save();journey.put({faith:fai})};
$('who').onkeydown=x=>{if(x.key=='Enter')$('start').click()};
$('opts').onchange=x=>{const v=+x.target.value;if(ans[at]!==v){ans[at]=v;ans.length=at<STORY?Math.min(ans.length,Math.max(at+1,STORY)):at+1}$('need').textContent='';dis();save();kick(3)};
$('note').oninput=()=>{notes[at]=$('note').value;save()};
$('form').onsubmit=x=>{x.preventDefault();if(ans[at]==null){$('need').textContent='Choose the answer closest to yours to continue.';return}at++;if(at>=N){fresh=true;reveal()}else go()};
$('skip').onclick=result;
$('back').onclick=()=>{at--;go()};
$('change').onclick=()=>{at=0;go()};
$('again').onclick=()=>{ans=[];notes={};name='';$('who').value='';set=null;at=-1;save();go()};

// Motes of colored light. They stir when an answer is chosen.
let stir=0; function kick(n){stir=Math.max(stir,n)}
if(!still){
  const c=$('motes'),x=c.getContext('2d'),R=Math.random; let W,H,last=0;
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}; size(); addEventListener('resize',size);
  const M=Array.from({length:48},(_,i)=>({x:R(),y:R(),r:1+R()*2.6,v:.008+R()*.02,t:R()*7,c:L[K[i%21]].g}));
  const frame=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;stir*=.96;x.clearRect(0,0,W,H);
    for(const m of M){m.t+=dt;m.y-=m.v*dt*(1+stir*5);m.x+=Math.sin(m.t*.7)*.006*dt*(1+stir*4);if(m.y<-.02){m.y=1.02;m.x=R()}
      x.fillStyle=m.c;x.globalAlpha=.12;x.beginPath();x.arc(m.x*W,m.y*H,m.r*3.2,0,7);x.fill();x.globalAlpha=.4+.3*Math.sin(m.t*1.6);x.beginPath();x.arc(m.x*W,m.y*H,m.r,0,7);x.fill()}
    requestAnimationFrame(frame)}; requestAnimationFrame(frame);
}

const good=s=>s&&s.q?.length==STORY&&s.q.every(i=>Q[i])&&s.f?.length==F.length&&s.f.every((i,j)=>F[j].v[i])&&s.p?.length==STORY&&s.p.every((p,i)=>[...p].sort().join('')==[...Q[s.q[i]][1].keys()].join(''));
function boot(d){
  if(!d||!Array.isArray(d.ans))try{d=JSON.parse(localStorage.getItem('aeterno-culture'))}catch{}
  if(d&&Array.isArray(d.ans)){
    seen=Array.isArray(d.seen)?d.seen:[];name=d.name||'';aff=AFF[d.aff]?d.aff:'';$('who').value=name;$('aff').value=aff;fai=d.fai||'';$('fai').value=fai;
    if(good(d.set)){set=d.set;ans=d.ans.map(v=>v==null?null:+v);notes=d.notes||{};at=Math.min(d.at,N);
      if(at>0&&[...Array(at).keys()].some(i=>!(ans[i]>=0&&ans[i]<(i<STORY?5:F[i-STORY].k)))){at=-1;ans=[]}}
  }
  go();
}
const hot=window.claude?.hot; hot?.snapshot?.(state);
const begin=d=>{boot(d);journey.mount('people')};
hot?.ready?hot.ready(begin):begin(hot?.data);
}
