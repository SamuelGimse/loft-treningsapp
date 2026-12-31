import {btn,icon} from './ui.js'
import {exercises} from './library.js'
// Side projection. Pair order: hip, shoulder, elbow, hand, knee, ankle.
// Optional trailing pairs describe the opposite knee/ankle and elbow/hand.
const motions=new Map()
function move(keys,cue,start,end,fixture='',weight=''){
 for(const id of keys.split(' '))motions.set(id,{cue,start,end,fixture,weight})
}
const stand=[108,109,108,57], legs=[108,145,108,181]
const arm=a=>[...stand,...a,...legs]
const lying=a=>[110,120,58,120,...a,146,120,146,157]
const seat=a=>[90,112,90,60,...a,126,112,126,148]
const lean=a=>[85,111,129,83,...a,114,135,105,170]
const bench='35,131 133,131 133,160 35,160 35,131'
const stool='55,123 115,123 115,157 55,157 55,123'
const overhead='68,12 161,12'
const press='Senk mot brystet. Hold håndleddet over albuen og press kontrollert opp.'
move('benk hantelpress smal',press,lying([83,126,83,98]),lying([63,94,63,66]),bench,'load')
move('skra skra-man','Støtt ryggen mot skråbenken. Senk mot øvre bryst og press opp.',[110,125,66,97,88,108,88,80,146,125,146,161],[110,125,66,97,73,71,73,43,146,125,146,161],'37,91 106,136 153,136','load')
move('brystpress','Hold ryggen støttet. Press håndtakene frem og brems tilbake.',seat([81,84,107,76]),seat([116,65,143,69]),stool,'handle')
move('flyes pec','Hold en liten bøy i albuene. Samle hendene foran brystet i en bue.',arm([132,64,155,77]),arm([119,65,111,78]),'front','handle')
move('pushups','Hold kroppen samlet fra hæler til hode. Senk brystet og press gulvet fra deg.',[110,151,160,139,164,164,164,191,75,160,40,170],[110,183,162,181,137,186,164,191,74,185,38,188],'floor')
move('dips','Støtt deg på parallelle håndtak. Bøy albuene til en behagelig dybde og press opp.',[108,94,112,42,110,68,110,96,108,130,78,151],[100,125,117,76,91,77,110,96,100,161,68,177],'82,101 140,101 140,188')
move('militaer','Spenn magen. Press stangen over hodet og senk til øvre bryst.',arm([133,73,129,46]),arm([110,31,110,4]),'','load')
move('press skulder','Sitt stødig og press opp fra skulderhøyde uten å svaie.',seat([114,75,111,48]),seat([93,34,93,7]),stool,'load')
move('side','Løft armene ut til siden mot skulderhøyde. Senk rolig.',arm([115,82,122,109]),arm([134,57,161,60]),'front','load')
move('bak','Len deg frem med stabil rygg. Før armene ut til siden og senk rolig.',[108,84,108,65,115,90,120,117,109,132,108,169],[108,84,108,65,134,65,161,68,109,132,108,169],'front','load')
move('face','Trekk tauet mot ansiktet med albuene høyt. Før rolig tilbake.',arm([134,55,161,52]),arm([90,54,114,41]),'high','handle')
const hang=[110,117,110,65,110,39,110,12,110,153,110,189]
move('pullups chins','Trekk albuene ned mot sidene. Løft kroppen uten å svinge og senk rolig.',hang,[110,68,110,16,128,34,110,12,110,104,110,140],overhead)
move('nedtrekk','Trekk ned foran hodet mot øvre bryst. Slipp rolig opp igjen.',seat([97,35,104,9]),seat([107,81,118,56]),'pulley','handle')
move('roing strikkro','Trekk hendene mot magen med albuene tett inntil. Hold overkroppen stabil.',seat([115,68,141,76]),seat([77,83,104,89]),'row','handle')
move('stangro enarm','Bøy i hoften med rolig rygg. Trekk vekten mot nedre ribbein og senk.',lean([129,109,129,136]),lean([104,78,105,105]),'','load')
move('rygghev','Bøy i hoften over puten og løft til kroppen er rett. Unngå å svaie.',[104,104,151,126,126,130,144,110,79,130,54,156],[104,104,140,66,138,92,120,72,79,130,54,156],'47,147 107,111 107,176')
move('curl hammercurl stangcurl kabelcurl','Hold albuene ved siden. Bøy armene og senk vekten kontrollert.',arm([109,83,116,109]),arm([109,83,124,60]),'','load')
move('pushdown','Hold overarmene i ro. Strekk albuene og før tauet rolig opp.',arm([115,82,141,75]),arm([115,82,123,108]),'high','handle')
move('fransk','Hold overarmene stabile. Bøy albuene, senk bak hodet og strekk opp.',lying([48,96,37,71]),lying([48,96,23,106]),bench,'load')
for(const id of ['kneb','egen','goblet','front']){
 const back=id==='kneb'
 move(id,'Stå med hele foten i gulvet. Bøy hofter og knær i samme retning som tærne. Reis deg kontrollert.',
 arm(back?[95,80,104,55]:[131,68,119,48]),[78,146,106,102,...(back?[83,114,101,99]:[121,123,117,96]),114,144,108,181],'',id==='egen'?'':'load')
}
move('utfall bulgarsk','Ta en delt stilling. Senk bakre kne og skyv gjennom fremre fot.',[104,117,104,65,107,91,109,118,123,147,137,180,87,149,68,179],[104,145,104,93,107,119,109,146,140,144,137,180,102,181,68,179],'','load')
move('bein','Hold bekkenet mot setet. Press platen bort og bøy knærne rolig igjen.',[88,135,54,96,56,122,82,130,101,101,136,94],[88,135,54,96,56,122,82,130,119,116,144,90],'leg')
move('strekk','Plasser puten over ankelen. Strekk kneet og senk rolig.',seat([85,86,101,108]),[90,112,90,60,85,86,101,108,126,112,162,112],stool,'pad')
move('laarcurl','Hold lårene mot setet og trekk hælene bakover under setet.',[90,112,90,60,85,86,101,108,126,112,162,112],[90,112,90,60,85,86,101,108,126,112,112,145],stool,'pad')
move('mark','Hold stangen nær kroppen. Skyv gulvet fra deg og strekk hofter og knær.',[80,139,119,105,121,131,121,158,116,145,108,181],arm([116,82,121,109]),'','load')
move('rumensk','Skyv hoftene bak med lett knebøy. Hold stangen nær beina og reis deg.',arm([116,82,121,109]),lean([127,109,122,136]),'','load')
move('hip','Støtt øvre rygg på benken. Løft hoften uten å svaie og senk rolig.',[91,147,54,110,61,135,87,142,121,127,141,157],[106,110,54,110,79,118,105,106,142,110,141,157],'22,120 64,120 64,159','load')
move('bro','Ligg med bøyde knær. Press gjennom føttene og løft hoften.',[104,180,52,180,78,184,105,185,127,152,151,179],[99,157,52,180,78,184,105,185,131,141,151,179],'floor')
move('ta','Løft hælene langsomt, hold kort og senk igjen.',arm([133,64,141,38]),[108,97,108,45,133,52,141,26,108,133,108,169],'floor')
move('swing','La hoftene drive kulen frem. Hold armene lange og før hoftene bak på returen.',lean([111,102,91,121]),arm([134,60,161,63]),'','load')
move('situps','Ligg med bøyde knær. Rull overkroppen opp uten å trekke i nakken.',[103,180,51,180,77,176,57,158,126,152,150,179],[103,180,112,129,126,151,102,140,126,152,150,179],'floor')
move('crunch','Knel med tauet ved hodet. Før ribbeina mot bekkenet og rull tilbake.',[103,145,106,93,130,103,115,80,103,181,67,181],[103,145,151,125,149,151,165,129,103,181,67,181],'high','handle')
move('deadbug','Hold korsryggen stabil. Strekk motsatt arm og bein rolig ut. Bytt side.',[110,180,58,180,58,154,58,127,110,144,146,144,110,144,146,144,58,154,58,127],[110,180,58,180,33,173,7,166,145,172,181,172,110,144,146,144,58,154,58,127],'floor')
move('beinhev','Heng stabilt. Løft beina uten fart og senk rolig.',hang,[...hang.slice(0,8),146,117,182,117],overhead)
move('wrist','Støtt underarmen på låret med håndflaten opp. Bøy bare håndleddet.',[90,112,115,67,112,93,139,93,126,112,126,148],[90,112,115,67,112,93,139,93,126,112,126,148],stool,'wrist')

const hints={smal:'Bruk smalere grep enn i vanlig benkpress.',chins:'Håndflatene vender mot deg.',pullups:'Håndflatene vender bort fra deg.',hammercurl:'Hold tomlene opp.',enarm:'Jobb med én arm om gangen.',front:'Hvil stangen foran på skuldrene.',goblet:'Hold kulen ved brystet.',bulgarsk:'Bakre fot hviler på en lav benk.',kneb:'Stangen hviler på øvre rygg.',bak:'Sett forfra med overkroppen bøyd frem.',pec:'Sitt med ryggen støttet.',strikkro:'Fest strikken godt foran deg.'}
export function thumbnail(ex){
 const id=ex.motion||ex.id
 if(!motions.has(id))return ''
 return `<svg class="motion-thumb" aria-hidden="true" data-pose="${id}" viewBox="-8 -21 236 230">${draw(id,.35)}</svg>`
}
const visible=new Set()
let running=false
const reduced=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')
const observer=globalThis.IntersectionObserver&&new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries){
  if(isIntersecting&&target.isConnected)visible.add(target)
  else visible.delete(target)
 }
 if(!running&&visible.size){running=true;requestAnimationFrame(advance)}
})
let previous=0
function advance(now){
 if(now-previous>65&&!document.hidden&&!reduced.matches){
  previous=now
  const t=(1-Math.cos(now*Math.PI/1900))/2
  for(const el of visible){
   if(!el.isConnected){visible.delete(el);continue}
   if(!document.querySelector('dialog[open]')||el.closest('dialog[open]'))el.innerHTML=draw(el.dataset.pose,t)
  }
 }
 running=visible.size>0&&!reduced.matches
 if(running)requestAnimationFrame(advance)
}
export function watchMoves(){
 if(!observer)return
 observer.disconnect()
 visible.clear()
 document.querySelectorAll('[data-pose]').forEach(el=>observer.observe(el))
}
reduced?.addEventListener?.('change',watchMoves)
export function demo(ex){
 const id=ex.motion||ex.id
 const m=motions.get(id)
 if(!m)return ''
 const ref=exercises.find(e=>e.id===id)
 return `<div class="demo" data-move="${id}"><svg viewBox="-8 -21 236 230" aria-label="Bevegelse for ${ref.name}" role="img"></svg>
 <div class="row">${btn('toggle','Pause','soft')}<input type="range" min="0" max="100" value="0" aria-label="Bevegelse fra start til slutt"></div>
 <p>${ex.motion?'<b>Eksempel · '+ref.name+'</b><br>':''}${hints[id]||''} ${m.cue}</p></div>`
}
function draw(id,t){
 const {start,end,fixture:f,weight}=motions.get(id)
 const a=start.map((v,i)=>v+(end[i]-v)*t)
 let [x,y,u,v,e,g,h,j,k,l,b,c,K,L,B,C,E,G,H,J]=a
 const ink='#283344',orange='#fa5725',grey='#99a3b2'
 const line=(pts,w=5,color=grey)=>`<polyline points="${pts}" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
 const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
 const front=f==='front'
 if(front){E=2*u-e;G=g;H=2*u-h;J=j;K=97;L=l;B=93;C=c;k=119;b=123}
 if(id==='bulgarsk'){B=55;C=151;K=82;L=145+t*27}
 if(id==='laarcurl'||id==='strekk'){
 const r=(id==='laarcurl'?t*1.97:(1-t)*Math.PI/2)
 b=k+36*Math.cos(r);c=l+36*Math.sin(r)
 }
 if(id==='beinhev'){k=x+36*Math.sin(t*1.57);l=y+36*Math.cos(t*1.57);b=2*k-x;c=2*l-y}
 if(['curl','hammercurl','stangcurl','kabelcurl','pushdown','fransk'].includes(id)){
 const r=id==='pushdown'?-.26+1.53*t:id==='fransk'?-1.98-1.54*t:1.30-2.30*t
 h=e+27*Math.cos(r);j=g+27*Math.sin(r)
 }
 if(id==='side'||id==='bak'){
 const r=.17+1.37*t
 e=u+26*Math.sin(r);g=v+26*Math.cos(r);h=2*e-u;j=2*g-v;E=2*u-e;G=g;H=2*u-h;J=j
 }
 let out=line([13,194,206,194],2,'#dfe3e8')
 if(/^\d/.test(f))out+=line(f,7)
 if(f==='floor'&&id!=='ta')out+=line([6,194,208,194],5)
 if(id==='bulgarsk')out+=line([33,157,67,157,67,193])
 if(id==='ta')out+=line([85,v-9,134,v-9,150,v-9,150,190])
 if(f===bench||id==='skra'||id==='skra-man')out+=line([18,166,178,166],3)
 if(f==='row'||f==='pulley')out+=line(stool)
 if(f==='leg')out+=line([37,93,84,147,110,147],8)+line([b-9,c-21,b+22,c+13],7)
 if(f==='high'||f==='row'||id==='kabelcurl'||f==='pulley')out+=line([h,j,f==='pulley'?104:197,id==='kabelcurl'?191:f==='row'?82:0],3)
 if(id==='hip')out+=line([125,164,177,164],3)
 if(id==='brystpress')out+=line([55,29,h,j],4)
 if(id==='pec'||id==='flyes'){
  const spread=1-t
  const left=u-18,right=u+18
  if(id==='pec'){
   y=106;k=130;l=127;b=130;c=165;K=86;L=127;B=86;C=165

  }
  e=right-4+28*spread;g=v+8;h=u+4+63*spread;j=v+10
  E=2*u-e;G=g;H=2*u-h;J=j
  out=line([13,194,206,194],2,'#dfe3e8')+(id==='flyes'?line([0,39,H,J],2)+line([218,39,h,j],2):line([80,114,136,114,136,164],7))
  out+=line([left,v,right,v],16,ink)+line([left,v,E,G,H,J],9,orange)
  E=null
 }
 if(K!=null)out+=line([x,y,K,L,B,C],10,grey)
 if(E!=null)out+=line([u,v,E,G,H,J],9,grey)
 const foot=id==='ta'?185:c+4
 out+=line([x,y,k,l],15,ink)+line([k,l,b,c],11,ink)+line([b,c,b+13,foot],8,ink)
 const len=Math.hypot(u-x,v-y)
 out+=line([x,y,u,v],21,ink)+dot(u+(u-x)*21/len,v+(v-y)*21/len,11,ink)
 out+=line([id==='pec'||id==='flyes'?u+18:u,v,e,g,h,j],10,orange)+dot(e,g,3,'white')+dot(k,l,3,orange)
 if(weight==='pad')out+=dot(b,c,9,orange)
 if(weight==='handle')out+=dot(h,j,5,ink)
 if(weight==='wrist'){const r=1-2*t;out+=line([h,j,h+13*Math.cos(r),j+13*Math.sin(r)],6,orange);h+=13*Math.cos(r);j+=13*Math.sin(r)}
 if(weight==='load'||weight==='wrist'){
 const disc=(p,q)=>dot(p,q,exercises.find(ex=>ex.id===id).equipment==='Vektstang'?13:8,ink)+dot(p,q,3,'#fff')
 out+=disc(h,j)
 if(front)out+=disc(H,J)
 }
 return out
}
let frame
export function play(){
 cancelAnimationFrame(frame)
 const root=document.querySelector('dialog[open] .demo')
 if(!root)return
 const svg=root.querySelector('svg'),slider=root.querySelector('input'),button=root.querySelector('button')
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,phase=0,last=0
 function paint(t){svg.innerHTML=draw(root.dataset.move,t);slider.value=Math.round(t*100);button.textContent=paused?'Spill av':'Pause'}
 function animate(now){
  if(!root.isConnected||!root.closest('dialog[open]')||paused)return
  if(now-last>32){phase+=(last?Math.min(80,now-last):0)*Math.PI/1900;last=now;paint((1-Math.cos(phase))/2)}
  frame=requestAnimationFrame(animate)
 }
 button.onclick=()=>{paused=!paused;cancelAnimationFrame(frame);last=0;paint(slider.value/100);if(!paused)frame=requestAnimationFrame(animate)}
 slider.oninput=()=>{paused=true;phase=Math.acos(1-slider.value/50);paint(slider.value/100)}
 paint(0);if(!paused)frame=requestAnimationFrame(animate)
}
