import {routines} from './splits.js'
import {presets,muscles} from './library.js'
import {btn,esc,icon,date} from './ui.js'
import {options} from './views.js'

export const weekdays=['Man','Tir','Ons','Tor','Fre','Lør','Søn']
function midnight(time){
 const day=new Date(time)
 day.setHours(0,0,0,0)
 return day
}
function scheduled(day,days){
 const d=new Date(day)
 while(!days.includes((d.getDay()+6)%7))d.setDate(d.getDate()+1)
 return d
}
export function nextSession(state,now=Date.now()){
 const p=state.program
 if(!p)return null
 const history=state.workouts.filter(w=>p.completed.includes(w.id)).sort((a,b)=>b.end-a.end)
 const start=midnight(history[0]?.end??p.start)
 if(history.length)start.setDate(start.getDate()+1)
 const planned=scheduled(start,p.days)
 const today=midnight(now)
 const missed=planned<today
 const index=history.length%p.order.length
 const template=[...state.templates,...presets,...routines].find(t=>t.id===p.order[index])
 return {planned,missed,index,template,when:missed?today:planned}
}
export function programCard(state){
 const s=nextSession(state)
 return `<section class="box panel program"><div class="row"><h2>Mitt program</h2>${btn('program',s?'Endre':'Lag program','link')}</div>
 ${s?`<div class="row"><div><b>${esc(s.template.name)}</b><small>${s.missed?'Gikk du glipp av '+date(s.planned)+'? Fortsett her når det passer.':'Neste økt · '+date(s.when)}</small></div>${btn('plan',icon('play',17)+'Vis økt','soft')}</div>`:'<p>Velg treningsdager og la øktmalene rotere i din rekkefølge.</p>'}</section>`
}
export function programForm(state){
 const p=state.program
 const templates=Object.fromEntries([...presets,...routines,...state.templates].map(t=>[t.id,t.name]))
 const days=p?.days||[0,2,4]
 return `<form class="stack" id="program">${btn('catalog','Se 18 ferdige programmer','soft')}<p>Velg dager og opptil seks økter i rekkefølge. Rotasjonen fortsetter der du slapp, også om du går glipp av en dag.</p>
 <fieldset class="weekdays"><legend>Treningsdager</legend>${weekdays.map((d,i)=>`<label class="check"><input name="day" type="checkbox" value="${i}" ${days.includes(i)?'checked':''}>${d}</label>`).join('')}</fieldset>
 ${[0,1,2,3,4,5].map(i=>`<label>Økt ${i+1}<select name="order"><option value="">Ingen</option>${options(templates,(p?.order||['upper','lower','full'])[i])}</select></label>`).join('')}
 ${p?'<small>Endrer du rekkefølgen, starter rotasjonen på nytt. Historikken beholdes.</small>':''}
 <button class="primary">Lagre program</button>${p?btn('endProgram','Avslutt program','outline'):''}</form>`
}
export function planDetails(state,log,byId){
 const {template:t,planned,missed,index,when}=nextSession(state)
 const groups=[...new Set(t.ids.flatMap(key=>byId(key).primary))]
 const recent=groups.filter(m=>log[m]?.hours<48)
 return `<div class="stack"><b>Økt ${index+1} av ${state.program.order.length} · ${date(when)}</b>
 ${missed?`<p>Økten var planlagt ${date(planned)}. Forslag til justering: Gjør denne økten når du er klar og fortsett i vanlig rekkefølge. Du trenger ikke ta igjen flere økter på én dag.</p>`:''}
 <p>${t.ids.map(k=>esc(byId(k).name)).join(' · ')}</p>
 ${recent.length?`<div class="hint">Nylig brukt · ${recent.map(m=>muscles[m]).join(', ')}. Vurder en hviledag eller en lettere økt ut fra dagsformen.</div>`:''}
 ${btn('muscles','Se restitusjon per muskelgruppe','outline')}
 ${btn('start '+t.id,icon('play',18)+'Start økt','primary')}</div>`
}