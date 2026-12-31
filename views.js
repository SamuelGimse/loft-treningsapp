import {esc,icon,btn,ib,fmt,date} from './ui.js'
import {demo,thumbnail} from './motion.js'
import {muscles,equipment,exercises} from './library.js'
import {anatomy} from './anatomy.js'
import {records,history,stats} from './data.js'
import {recommendation,advice,setText} from './coach.js'

export const muscleNames=keys=>keys.map(k=>muscles[k]).join(', ')
export const desc=ex=>esc(ex.equipment)+' · '+muscleNames(ex.primary)
export const exerciseRow=(ex,action='detail',extra='right')=>btn(action+' '+ex.id,`<span class="tile">${thumbnail(ex)||icon('gym')}</span><span class="grow"><b>${esc(ex.name)}</b><small>${desc(ex)}</small></span>${icon(extra)}`,'listrow')
export function options(obj,selected){
 return Object.entries(obj).map(([k,v])=>`<option value="${esc(k)}" ${k===selected?'selected':''}>${esc(v)}</option>`).join('')
}
export const searchFields=`<div class="filters"><label class="search">${icon('search')}<input type="search" id="query" aria-label="Søk i øvelser" placeholder="Søk i øvelser …"></label><select aria-label="Muskelgruppe" id="group"><option value="">Alle muskler</option>${options(muscles)}</select></div>`
export const nameField=(label,name='')=>`<label>${label}<input type="text" name="name" maxlength="120" required value="${esc(name)}"></label>`
export function customForm(){
 const checks=key=>Object.entries(muscles).map(([k,v])=>`<label class="check"><input type="checkbox" name="${key}" value="${k}">${v}</label>`).join('')
 return `<form id="custom" class="stack">${nameField('Navn på øvelsen')}<label>Utstyr<select name="equipment">${equipment.map(e=>'<option>'+e+'</option>').join('')}</select></label>
 <label>Vis bevegelse fra<select name="motion"><option value="">Ingen tilsvarende øvelse</option>${options(Object.fromEntries(exercises.map(e=>[e.id,e.name])))}</select></label>
 <fieldset><legend>Primære muskler · velg minst én</legend>${checks('primary')}</fieldset>
 <fieldset><legend>Sekundære muskler · valgfritt</legend>${checks('secondary')}</fieldset>
 <button class="primary">Lagre øvelse</button></form>`
}
function muscleMap(ex){
 const colors=Object.fromEntries([...ex.primary.map(m=>[m,'#ff602f']),...ex.secondary.map(m=>[m,'#ffb094'])])
 return anatomy(colors)
}
function legend(ex){
 return `<span class="key muscle-key"><span>Primær · ${muscleNames(ex.primary)}</span><span>Sekundær · ${muscleNames(ex.secondary)||'Ingen angitt'}</span></span>`
}
export function technique(ex){
 const motion=demo(ex)
 return `<div class="tech${motion?'':' static-map'}">${motion}${muscleMap(ex)}${legend(ex)}</div>`
}
export function exerciseInfo(ex,workouts,log){
 return `${technique(ex)}<div class="stack">
 <p>${esc(ex.equipment)}</p>
 ${advice(recommendation(workouts,ex),ex,log)}
 ${btn('use '+ex.id,icon('plus')+'Legg til i økt','primary')}</div>`
}
export function workoutDetails(w,byId){
 const s=stats([w])
 return `<p>${date(w.end)} · ${s.minutes} min · ${s.sets} sett · ${fmt(s.volume)} kg</p>
 ${w.items.map(i=>`<div class="entry"><b>${esc(byId(i.exerciseId).name)}</b><small>${i.sets.map(setText).join(' · ')}</small></div>`).join('')}
 <div class="actions">${btn('repeat '+w.id,icon('repeat')+'Gjenta','primary')}${btn('edit '+w.id,icon('edit')+'Rediger','outline')}${ib('delete '+w.id,'bin','Slett økt')}</div>
 ${btn('cooldown '+w.id,'Vis tøyeøvelser','link')}`
}
export function recovery(log,focus){
 const list=Object.entries(muscles).sort(([a],[b])=>(b===focus)-(a===focus)||(log[b]?.end||0)-(log[a]?.end||0))
 return `<p>Vi anslår omtrent 48 timer etter siste økt som et holdepunkt. Søvn, intensitet og dagsform kan endre behovet. Kartet viser tid siden registrert bruk.</p>`+
 list.map(([m,name])=>{
  const l=log[m]
  return `<div class="entry ${focus===m?'focus':''}"><b>${name}</b>${l?`<small>Sist · ${date(l.end)} · ${esc(l.name)} · ${l.primary?'Primær':'Sekundær'}</small><progress max="48" value="${Math.min(48,l.hours)}" aria-label="Timer siden trening"></progress><small>Estimat · ${l.hours>=48?'48 timer har gått':'ca. '+Math.ceil(48-l.hours)+' t igjen'}</small>`:'<small>Ingen registrert bruk</small>'}</div>`
 }).join('')
}
export function itemCard(item,i,ex,workouts,log,editing){
 const field=(key,n,s,label)=>`<input type="text" inputmode="${key==='reps'?'numeric':'decimal'}" autocomplete="off" aria-label="${label}, sett ${n+1}, ${esc(ex.name)}" data-field="${i} ${n} ${key}" value="${s[key]===null?'':fmt(s[key]).replace(/\s/g,'')}" placeholder="–" maxlength="8">`
 return `<section class="box item" id="item-${i}"><div class="row"><div><h3>${esc(ex.name)}</h3><small>${desc(ex)}</small></div>${ib('remove '+i,'bin','Fjern øvelse')}</div>
 ${btn('motion '+ex.id,'<span class="pose-pair">'+thumbnail(ex)+muscleMap(ex)+'</span>'+legend(ex)+'<span class="inline">'+(demo(ex)?icon('play',15)+'Vis animasjon og muskler':'Vis muskler')+'</span>','motion-open wide')}
 ${editing?'':advice(recommendation(workouts,ex),ex,log)}
 <div class="sets heading"><span>Sett</span><span>Kg</span><span>Reps</span>${btn('rpe','RPE '+icon('info',13))}<span>Ferdig</span></div>
 ${item.sets.map((s,n)=>`<div class="sets ${s.done?'done':''}">${btn('removeSet '+i+' '+n,String(n+1),'number','Fjern sett '+(n+1))}${field('kg',n,s,'Kilo')}${field('reps',n,s,'Repetisjoner')}${field('rpe',n,s,'Anstrengelse')}${btn('done '+i+' '+n,icon('check'),'tick',s.done?'Angre sett '+(n+1):'Fullfør sett '+(n+1))}</div>`).join('')}
 ${btn('addSet '+i,icon('plus',18)+'Legg til sett','soft wide')}</section>`
}

export function progress(workouts,byId,chosen,metric,goal){
 const ids=[...new Set([...workouts].sort((a,b)=>b.end-a.end).flatMap(w=>w.items.map(i=>i.exerciseId)))]
 const id=ids.includes(chosen)?chosen:ids[0]
 const rec=records(workouts,id), data=history(workouts,id).reverse()
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);return d})
 const cnt=workouts.filter(w=>w.end>=days.at(-1)&&w.end<=Date.now()).length
 const head=`<div class="row"><h1>Fremgang</h1>${btn('settings',cnt+' / '+goal+' økter på 7 dager '+icon('settings',17),'link')}</div>`
 if(!id)return head+`<div class="box panel stack"><h2>Dine personlige rekorder</h2><p>Fullfør en økt for å følge vekter, repetisjoner og volum over tid.</p>${btn('start','Start ny økt','primary')}</div>`
 const labels={kg:'Tyngste løft',reps:'Flest reps',volume:'Øktvolum'}
 const unit=metric==='reps'?' reps':' kg'
 const pts=data.map(({workout})=>({v:records([workout],id)[metric],d:date(workout.end)})).slice(-20)
 const max=Math.max(1,...pts.map(p=>p.v))
 const xy=pts.map((p,i)=>[pts.length===1?170:26+288*i/(pts.length-1),131-104*p.v/max])
 const svg=`<svg class="chart" role="img" aria-label="${labels[metric]} i de siste ${pts.length} øktene" viewBox="0 0 340 160">
 ${[27,79,131].map(y=>`<path stroke="#e8e9ea" d="M12 ${y}h316"/>`).join('')}
 <polyline points="${xy.join(' ')}" stroke="#fa5120" stroke-width="2.5" fill="none"/>
 ${xy.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="4" fill="#fa5120"><title>${pts[i].d} · ${fmt(pts[i].v)+unit}</title></circle>${(pts.length<7 || i===0 || i===pts.length-1)?`<text x="${x}" y="${y-10}" text-anchor="middle">${fmt(pts[i].v)}</text>`:''}`).join('')}</svg>`
 return head+`<label>Øvelse<select id="progressEx">${options(Object.fromEntries(ids.map(k=>[k,byId(k).name+' · '+byId(k).equipment])),id)}</select></label>
 <div class="box panel stack"><h2>Personlige rekorder</h2><div class="metrics">${Object.entries(labels).map(([key,label])=>`<div><strong>${fmt(rec[key])}${key==='reps'?'':' kg'}</strong>${label}</div>`).join('')}</div></div>
 <div class="box panel stack"><div class="row"><h2>Utvikling</h2><select id="metric" aria-label="Måling">${options(labels,metric)}</select></div>${svg}
 <div class="row sub"><span>${pts[0].d}</span><span>${pts.length===1?'Ett målepunkt':pts.at(-1).d}</span></div><small>Opptil 20 økter. Volum er summen av registrerte kilo × repetisjoner. Kroppsvekt er utelatt.</small></div>
 <div class="box panel"><h2>Registrerte sett</h2>${data.reverse().map(({workout,sets})=>`<div class="entry"><b>${date(workout.end)}</b><small>${sets.map(setText).join(' · ')}</small></div>`).join('')}</div>`
}
