import {icon,ib,btn,fmt,esc,date} from './ui.js'
import {stats} from './data.js'
import {muscles,presets} from './library.js'
import {anatomy} from './anatomy.js'
import {programCard} from './program.js'

export function header(page) {
 const nav=[['home','Oversikt'],['gym','Øvelser'],['history','Historikk'],['graph','Fremgang']]
 return `<div class="wrap bar">
 ${btn('nav home','<svg viewBox="0 0 50 36" width="46" height="36" fill="#ff5423"><path d="M0 32 10 8h9L9 32zm14 0 13-31h9L23 32zm14 0L38 8h9L37 32z"/></svg>LØFT','logo')}
 <nav>${nav.map(([k,l])=>btn('nav '+k,icon(k,20)+l,page===k?'active':'')).join('')}</nav>
 <div class="tools">${ib('friends','friends','Venner og innlogging')}${btn('timer',icon('timer')+'<span id="timeleft"></span>','round','Hviletimer')}${ib('settings','settings','Innstillinger')}</div></div>`
}
function weekCard(state,offset) {
 const today=new Date(),start=new Date()
 start.setHours(0,0,0,0)
 start.setDate(start.getDate()-(start.getDay()+6)%7+offset*7)
 const day=i=>{const d=new Date(start);d.setDate(d.getDate()+i);return d}
 const inWeek=state.workouts.filter(w=>w.end>=start && w.end<day(7))
 const s=stats(inWeek)
 return `<section class="box week"><div class="row"><h2>${offset?date(start,{day:'numeric',month:'short'})+' – '+date(day(6),{day:'numeric',month:'short'}):'Denne uken'}</h2>
 <div class="inline">${ib('week -1','left','Forrige uke')}${ib('week 1','right','Neste uke')}</div></div>
 <div class="days">${['Ma','Ti','On','To','Fr','Lø','Sø'].map((name,i)=>{
 const d=day(i),done=inWeek.some(w=>w.end>=d&&w.end<day(i+1))
 return btn('day '+d.getTime(),name+'<b>'+d.getDate()+'</b>',(d.toDateString()===today.toDateString()?'today ':'')+(done?'trained':''),date(d)+(done?', trent':''))
 }).join('')}</div>
 <div class="metrics">${[['gym','Økter',s.count],['clock','Minutter',s.minutes],['weight','Volum (kg)',fmt(s.volume)]].map(([key,l,n])=>`<div><strong>${icon(key,19)}${n}</strong><span>${l}</span></div>`).join('')}</div></section>`
}
export function workoutRow(w){
 const s=stats([w])
 return btn('workout '+w.id,`<span class="tile">${icon('gym')}</span><span class="grow"><b>${esc(w.name)}</b><small>${date(w.end)} · ${s.sets} sett · ${s.minutes} min</small></span>${icon('right')}`,'listrow')
}
export function noWorkouts() {
 return `<div class="box placeholder"><span class="tile">${icon('history',25)}</span><div><b>Ingen økter ennå</b><small>Fullfør din første økt for å se den her.</small></div></div>`
}
export function home(state,offset,colors){
 const d=state.draft
 return `<div class="dashboard">
 <section class="hero"><div class="stamp">${icon('calendar',17)}${date(Date.now(),{weekday:'long',day:'numeric',month:'long'})}</div>
 <h1>${d?(esc(d.name)||'Pågående økt'):'Klar for en økt?'}</h1>
 ${btn(d?'resume':'start',icon(d?'play':'plus')+(d?(d.end?'Fortsett redigering':'Fortsett økt'):'Start ny økt'),'primary')}</section>
 ${weekCard(state,offset)}
 <div class="left">
 <section>${btn('catalog',icon('gym')+'18 ferdige programmer'+icon('right',17),'wide outline split-link')}<div class="row section-title"><h2>Øktmaler</h2>${btn('template',icon('plus',18)+'Ny mal','link')}</div>
 <div class="templates">${[...state.templates,...presets].map(t=>`<article class="box preset">
 <button class="preview" data-act="preview ${t.id}"><img src="./${({full:13,upper:4,lower:1})[t.id]||4}.jpg" alt=""><span><b>${esc(t.name)}</b><small>${t.ids.length} øvelser</small></span></button>
 ${btn('start '+t.id,icon('play',16),'round launch','Start '+t.name)}</article>`).join('')}</div></section>
 <section><div class="row section-title"><h2>Siste økter</h2>${btn('nav history','Se alle'+icon('arrow',18),'link')}</div>
 ${state.workouts.length?'<div class="box">'+[...state.workouts].sort((a,b)=>b.end-a.end).slice(0,3).map(workoutRow).join('')+'</div>':noWorkouts()}</section>
 ${programCard(state)}</div>
 <section class="box map"><div class="row"><h2>Muskelkart</h2>${ib('muscles','info','Om muskelkartet')}</div>
 <div class="sub">Belastning de siste 48 timene</div>
 <button class="bodies" data-act="muscles" aria-label="Se muskelgrupper og estimert restitusjon">${anatomy(colors)}</button>
 <div class="key"><span>0–24 t</span><span>24–48 t</span><span>Ingen nylig</span></div>
 ${btn('muscles','Restitusjon per muskelgruppe'+icon('right',17),'soft wide')}
 </section>
 </div>`
}
