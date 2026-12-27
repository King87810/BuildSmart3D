/* ---------- controls ---------- */
const NAMES=['Design','Structure','Analysis','Cost','Quiz'];
const chips=(k,list)=>`<div class="chips">${list.map((n,i)=>`<button class="chip${S[k]==i?' on':''}" data-k="${k}" data-v="${i}">${n}</button>`).join('')}</div>`;
const slide=(k,label,a,b,st,u)=>`<div class="row"><label>${label}</label><input type="range" data-s="${k}" data-u="${u}" min="${a}" max="${b}" step="${st}" value="${S[k]}"><b>${S[k]}${u}</b></div>`;
const h=(t,x)=>`<h4>${t}</h4>${x}`;
function panels(){
 $('s0').innerHTML=slide('floors','Floors',2,40,1,'')+slide('w','Width',12,60,1,' m')+slide('d','Depth',12,48,1,' m')+slide('fh','Floor height',3,5,.1,' m')
  +h('Facade',chips('style',STY.map(x=>x.n)))+h('Roof',chips('roof',ROOF))+h('Use',chips('use',USE.map(x=>x[0])))+h('Lighting',chips('mood',MOOD.map(x=>x.n)))
  +'<button class="btn" data-a="play">Watch it being built</button>';
 $('s1').innerHTML=slide('bay','Bay size',4,10,.5,' m')+h('Columns',chips('col',COL.map(x=>x[0])))+h('Beams',chips('beam',BM.map(x=>x[0])))+h('Steel grade',chips('grade',GR.map(x=>x[0])))
  +h('Bracing',chips('brace',BR.map(x=>x[0])))+slide('nb','Braced bays',0,4,1,'')+h('Concrete core',chips('core',['No','Yes']))+h('Foundation',chips('fnd',FND))+h('Soil',chips('soil',SOIL.map(x=>x[0])));
 $('vw').innerHTML=VIEWS.map((n,i)=>`<button class="${S.view==i?'on':''}" data-k="view" data-v="${i}">${n}</button>`).join('');
}
function info(){
 const a=An;if(!a)return;
 $('s2').innerHTML=h('Load case',chips('load',LC))+(S.load==1?slide('wind','Wind speed',20,70,1,' m/s'):S.load==2?h('Seismic hazard',chips('hz',HZ)):'')
  +h('Checks',a.checks.map(([n,u,t])=>`<div class="chk"><div>${n}<small>${t}</small></div><span class="tag" style="background:${u<.9?'#2f9e6b':u<=1?'#c98a1b':'#d64545'}">${u<=1?'PASS':'FAIL'} ${Math.round(u*100)}%</span></div>`).join(''))
  +`<button class="btn alt" data-a="heat">${S.heat?'Hide':'Show'} stress colours</button>`+(S.load?`<button class="btn alt" data-a="sway">${sway?'Stop':'Start'} sway (exaggerated)</button>`:'')
  +'<p class="note">Simplified for learning. Not for real construction design.</p>';
 $('s3').innerHTML=`<div class="grid">${[['Total',fmt(a.tot)],['Per m²',fmt(a.tot/(a.fp*a.n))],['Steel (t)',fmt(a.steel)],['Concrete (m³)',fmt(a.conc)]].map(([l,v])=>`<div class="card"><small>${l}</small><b>${v}</b></div>`).join('')}</div>`
  +a.cost.map(([n,v])=>`<div class="chk"><div>${n}</div><b>${fmt(v)}</b></div>`).join('')+'<p class="note">Rough illustrative rates in US dollars.</p>';
}
const QS=[['What mainly resists sideways wind loads?',['Braces and core','Roof finish','Windows'],0],
 ['Which columns carry the most gravity load?',['Top floor','Ground floor','All the same'],1],
 ['Soft clay under a tall tower usually needs…',['Smaller pads','Piles','No foundation'],1],
 ['A longer beam span makes deflection…',['Much larger','Smaller','No different'],0]];
let qi=0,score=0,done=false;
function quiz(){const q=QS[qi];$('s4').innerHTML=q?`<small>Question ${qi+1} of ${QS.length}</small><p class="q">${q[0]}</p>${q[1].map((o,i)=>`<button class="opt" data-q="${i}">${o}</button>`).join('')}<div id="nx"></div>`:`<p class="q">Score: ${score} / ${QS.length}</p><button class="btn" data-a="again">Try again</button>`}
function tab(i){[...$('tabs').children].forEach((b,j)=>b.className=i==j?'on':'');for(let j=0;j<5;j++)$('s'+j).classList.toggle('on',i==j);$('body').scrollTop=0}
$('tabs').innerHTML=NAMES.map((n,i)=>`<button data-t="${i}">${n}</button>`).join('');
$('app').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const{k,v,a,t,q}=b.dataset;
 if(t!==undefined)tab(+t);
 else if(k){S[k]=+v;if(k=='view'){anim=false;pF.constant=pS.constant=1e4;setView()}else if(k=='mood')setMood();else dirty=true;panels();info()}
 else if(q!==undefined){if(done)return;done=true;const r=QS[qi][2];if(+q==r)score++;else b.classList.add('no');$('s4').querySelectorAll('.opt')[r].classList.add('ok');$('nx').innerHTML='<button class="btn" data-a="next">Next</button>'}
 else if(a=='play')play();
 else if(a=='heat'){S.heat^=1;if(S.heat&&S.view==0){S.view=1;setView();panels()}applyHeat();info()}
 else if(a=='sway'){sway^=1;info()}
 else if(a=='next'){qi++;done=false;quiz()}
 else if(a=='again'){qi=score=0;quiz()}});
$('app').addEventListener('input',e=>{const k=e.target.dataset.s;if(!k)return;S[k]=+e.target.value;e.target.nextElementSibling.textContent=S[k]+e.target.dataset.u});
$('app').addEventListener('change',e=>{if(e.target.dataset.s)dirty=true});
panels();quiz();tab(0);setMood();resize();frame_();rad=gR;requestAnimationFrame(loop);
