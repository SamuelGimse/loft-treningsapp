import {history} from './data.js'
import {muscles} from './library.js'
import {icon,fmt,date,esc,btn} from './ui.js'
import {stretchArt} from './anatomy.js'

const hour=3600000
export function muscleLog(workouts,byId,now=Date.now()){
 const log={}
 for(const w of workouts) for(const item of w.items){
  if(w.end===null||w.end>now) continue
  const ex=byId(item.exerciseId)
  for(const m of [...ex.primary,...ex.secondary]){
   if(!log[m]||log[m].end<w.end) log[m]={end:w.end,name:ex.name,sets:item.sets.length,hours:(now-w.end)/hour,primary:ex.primary.includes(m)}
  }
 }
 return log
}
export const muscleColors=log=>Object.fromEntries(Object.entries(log).filter(([,l])=>l.hours<48).map(([m,l])=>[m,l.hours<24?'#ff602f':'#ffb094']))

export function recommendation(workouts,ex,now=Date.now()){
 const [last,prev]=history(workouts.filter(w=>w.end<=now),ex.id)
 const body=ex.equipment==='Kroppsvekt'
 const trial={kg:body?0:null,reps:8}
 if(!last)return {...trial,note:(body?'Prøv uten ekstra vekt.':'Velg lett motstand.')+' Prøv opptil 8 rolige repetisjoner med god margin.'}
 const a=last.sets[0]
 if(now-last.workout.end>21*24*hour||last.sets.some(s=>s.rpe>=9)){
  return {last,kg:body?0:null,reps:Math.min(8,a.reps),note:'Start lettere enn sist eller velg en enklere variant. Prøv opptil '+Math.min(8,a.reps)+' repetisjoner.'}
 }
 const progress=prev && now-prev.workout.end<=42*24*hour && last.workout.end-prev.workout.end>=24*hour &&
   a.reps<15 && last.sets.length===prev.sets.length &&
   last.sets.every((s,i)=>s.kg===prev.sets[i].kg && s.reps===prev.sets[i].reps &&
   [s,prev.sets[i]].every(v=>v.rpe!=null&&v.rpe<=7))
 const reps=a.reps+(progress?1:0)
 const dose=(a.kg?fmt(a.kg)+' kg × ':'Uten ekstra vekt · ')+reps+' reps'
 return {last,kg:a.kg,reps,note:dose+(progress?' på første sett. To like økter med god margin.':' hvis det kjennes lett etter oppvarming.')}
}

export const setText=s=>(s.kg?fmt(s.kg)+' kg':'0 kg')+' × '+s.reps+(s.rpe?' (RPE '+fmt(s.rpe)+')':'')
export function advice(rec,ex,log){
 const facts=rec.last?`<b>Sist · ${date(rec.last.workout.end)}</b> ${rec.last.sets.map(setText).join(' · ')}`:
 '<b>Ny øvelse</b>'+ex.primary.map(m=>{
   const l=log[m]
   return l?`<div>${muscles[m]} · ${date(l.end)} · ${esc(l.name)}, ${l.sets} sett (${l.primary?'primær':'sekundær'})</div>`:''
 }).join('')
 return `<div class="facts">${facts}</div><div class="hint">${icon('spark',17)}<span><b>Forslag</b> · ${rec.note}</span></div>`
}
const stretch={
 bryst:['Bryst mot vegg','Legg underarmen mot en vegg med albuen bøyd. Drei kroppen forsiktig bort.'],
 skuldre:['Arm over brystet','Før armen på tvers av brystet. Støtt overarmen med motsatt hånd og senk skuldrene.'],
 biceps:['Armer bak ryggen','Samle hendene lavt bak ryggen. Strekk armene og løft hendene litt uten å svaie.'],
 triceps:['Arm bak hodet','Bøy én arm bak hodet. Støtt albuen med motsatt hånd.'],
 underarmer:['Håndledd og underarm','Hold armen frem med håndflaten opp. Før fingrene forsiktig ned med den andre hånden.'],
 mage:['Lett bakoverbøy','Ligg på magen. Støtt deg på underarmene og løft brystet litt mens hoftene hviler på gulvet.'],
 rygg:['Barnets posisjon','Stå på alle fire og før setet rolig mot hælene. La hendene ligge fremme og senk brystet.'],
 sete:['Liggende setetøying','Ligg på ryggen. Legg ankelen over motsatt lår og trekk dette låret rolig inn mot deg.'],
 forside:['Stående lårstrekk','Hold i veggen. Ta tak rundt ankelen og før hælen mot setet med knærne nær hverandre.'],
 bakside:['Hæl i gulvet','Sett én hæl foran deg og løft tærne. Hold kneet mykt og len deg litt frem fra hoften.'],
 legger:['Legg mot vegg','Støtt deg mot veggen. Sett én fot bak, strekk bakre kne og hold hælen nede.']
}
export function stretches(w,byId){
 const groups=[...new Set(['primary','secondary'].flatMap(k=>w.items.flatMap(i=>byId(i.exerciseId)[k])).map(m=>m==='korsrygg'?'rygg':m))]
 return `<h2>Forslag til tøying</h2><p>Valgfritt · Pust rolig og hold en lett strekk uten rykk. Stopp ved smerte.</p>`+groups.map(m=>{
  const [title,body]=stretch[m]
  return `<article class="stretch"><div>${stretchArt(m)}</div><div><h3>${title}</h3><p>${body}</p>
  ${btn('stretch',icon('timer',17)+'20 sek'+(['mage','rygg','biceps'].includes(m)?'':' per side'),'link')}</div></article>`
 }).join('')
}