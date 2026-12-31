import {empty,switchDiary,save,stats,parseBackup,storageKey} from './data.js'
import {activeDiary,activeKey,request,loginForm,friendPanel,preview} from './social.js'
import {exercises,presets,muscles} from './library.js'
import {header,home,workoutRow,noWorkouts} from './home.js'
import {icon,ib,btn,fmt,esc,date,clock} from './ui.js'
import {muscleLog,muscleColors,recommendation,stretches,advice} from './coach.js'
import {play,demo,watchMoves} from './motion.js'
import {technique} from './views.js'
import {routines,splits,catalog,splitPage} from './splits.js'
import {nextSession,programForm,planDetails,weekdays} from './program.js'
import {exerciseRow,searchFields,customForm,exerciseInfo,workoutDetails,recovery,itemCard,progress,muscleNames,nameField} from './views.js'

const $=s=>document.querySelector(s)
const app=$('#app'),modal=$('#modal'),dock=$('#dock')
let state,broken=false,offset=0,page='home',metric='kg',chosen,toastTimeout,template,pending,returnPicker=false,confirmFn
let restEnd=0,restLabel='Hvile',filterDate=null
const id=()=>crypto.randomUUID()
const all=()=>[...state.custom,...exercises]
const byId=k=>all().find(ex=>ex.id===k)
const findW=k=>state.workouts.find(w=>w.id===k)
const findT=k=>[...state.templates,...presets,...routines].find(t=>t.id===k)
const log=()=>muscleLog(state.workouts,byId)
function warn(message){
 $('#warning').hidden=false
 $('#warning').textContent=message
}
let account=activeDiary()
try{state=switchDiary(account)}catch(e){state=empty();broken=true;warn(e.message+' Bruk Innstillinger for å hente en sikkerhetskopi.')}
function selectAccount(code){
 if((code||null)===account)return
 if(code)localStorage.setItem(activeKey,code)
 else localStorage.removeItem(activeKey)
 account=code||null
 restEnd=0
 try{
  state=switchDiary(account)
  $('#warning').hidden=true
  broken=false
 }catch(e){state=empty();broken=true;warn(e.message)}
 offset=0;chosen=null;go('home')
}
async function social(route='me',body={}){
 if(location.hostname.endsWith('.github.io'))return popup('Lokal dagbok','<div class="stack"><p>Du kan bruke treningsdagboken uten konto. Øktene dine lagres i denne nettleseren. Innlogging og venner krever den lokale Løft-serveren.</p><p>Vil du flytte økter mellom enheter? Last ned en sikkerhetskopi på den ene og importer filen på den andre.</p>'+btn('settings','Åpne innstillinger','primary')+'</div>')
 if(preview)return popup('Venner og innlogging','<p>Design Bridge støtter ikke innlogging. Åpne selve appen på denne PC-en for å teste kontoer og venner.</p><a class="link" href="http://127.0.0.1:4173/" rel="noopener" target="_blank">Åpne Løft</a>')
 if(route==='me')popup('Venner','<p>Henter konto …</p>')
 try{
  const profile=await request(route,body)
  if(!modal.open&&route==='me')return
  selectAccount(profile.code)
  if(route==='logout'){close();toast('Logget ut. Du bruker nå gjestedagboken.');return}
  popup(profile.code?'Venner':'Logg inn',profile.code?friendPanel(profile):loginForm())
 }catch(e){
  if(route==='me')popup('Venner','<p>'+esc(e.message)+'</p>')
  else toast(e.message)
 }
}
function persist(){
 try{save(state);$('#warning').hidden=true;return true}
 catch(e){warn(e.message);toast(e.message);return false}
}
function toast(message){
 const t=modal.open?$('#notice'):$('#toast')
 t.textContent=message
 clearTimeout(toastTimeout)
 toastTimeout=setTimeout(()=>{$('#toast').textContent='';if($('#notice'))$('#notice').textContent=''},4000)
}
function popup(title,body,kind=''){
 modal.innerHTML=`<div class="row modalhead"><h2 id="title">${esc(title)}</h2>${ib('close','close','Lukk')}</div><div class="inside ${kind}">${body}</div><div id="notice" role="status"></div>`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0;play();watchMoves()
}
function close(){modal.close();modal.innerHTML='';watchMoves()}
function ask(title,text,label,action,destructive=false){
 confirmFn=action
 popup(title,`<p>${esc(text)}</p><div class="actions">${btn('close','Avbryt','outline')}${btn('yes',label,destructive?'danger':'primary')}</div>`)
}
const library=()=>`<div class="row"><h1>Øvelser</h1>${btn('custom',icon('plus',18)+'Egen øvelse','soft')}</div>${searchFields}<div class="box" id="results"></div>`
function results(){
 const q=$('#query').value.toLocaleLowerCase('nb').trim()
 const m=$('#group').value
 const pick=modal.open
 const ids=pick?(template?.ids||state.draft?.items.map(i=>i.exerciseId)||[]):[]
 const filtered=all().filter(ex=>{
  const groups=[...ex.primary,...ex.secondary]
  return (!m||groups.includes(m))&&[ex.name,ex.equipment,muscleNames(groups)].join(' ').toLocaleLowerCase('nb').includes(q)
 })
 $('#results').innerHTML=filtered.map(ex=>exerciseRow(ex,pick?'pick':'detail',pick?ids.includes(ex.id)?'check':demo(ex)?'play':'plus':'right')).join('')||'<p class="panel">Ingen treff. Prøv et annet søk eller lag en egen øvelse.</p>'
 watchMoves()
}
let selection
function picker(previous){
 popup('Velg øvelse',`<div class="selector">${searchFields}${btn('custom',icon('plus',18)+'Lag egen øvelse','link')}</div><div id="results"></div>`)
 if(previous){
  $('#query').value=previous.query
  $('#group').value=previous.group
 }
 results()
 if(previous){
  modal.scrollTop=previous.scroll
  modal.querySelector('[data-act="pick '+previous.id+'"]')?.focus({preventScroll:true})
 }
}
function previewExercise(id){
 const ex=byId(id),animation=demo(ex)
 if(!animation)return addExercise(id)
 selection={id,query:$('#query').value,group:$('#group').value,scroll:modal.scrollTop}
 const exists=template?template.ids.includes(id):state.draft.items.some(i=>i.exerciseId===id)
 const label=exists?(template?'Til malen':'Vis i økt'):(template?'Legg til i mal':'Legg til i økt')
 popup(ex.name,technique(ex)+
  '<small>'+esc(ex.equipment)+'</small>'+
  advice(recommendation(state.workouts,ex),ex,log())+
  '<div class="row pick-actions">'+btn('backPick','Tilbake','outline')+btn('use '+id,label,'primary grow')+'</div>','pick-preview')
}
function render(){
 $('#top').innerHTML=header(page)
 if(account)$('[data-act="friends"]').classList.add('signed')
 dock.innerHTML=''
 app.className=page==='home'?'':'narrow stack'
 if(page==='home')app.innerHTML=home(state,offset,muscleColors(log()))
 if(page==='history'){
  const list=state.workouts.filter(w=>!filterDate||date(w.end)===date(filterDate)).sort((a,b)=>b.end-a.end)
  app.innerHTML=`<div class="row"><h1>Historikk</h1>${btn('start',icon('plus',18)+'Ny økt','soft')}</div>
  ${filterDate?btn('nav history',date(filterDate)+icon('close',18),'outline'):''}${list.length?'<div class="box">'+list.map(workoutRow).join('')+'</div>':filterDate?'<p class="box panel">Ingen registrerte økter denne dagen.</p>':noWorkouts()}`
 }
 if(page==='gym'){app.innerHTML=library();results()}
 if(page==='graph')app.innerHTML=progress(state.workouts,byId,chosen,metric,state.goal)
 if(page==='train'){
  const d=state.draft
  const used=log()
  app.innerHTML=`<div class="row"><div><small>${d.end?'Redigerer · '+date(d.end):'Pågående økt'}</small><h1 id="elapsed">${d.end?'Rediger økt':'00:00'}</h1></div>${btn('discard',d.end?'Avbryt':'Forkast økt','link')}</div>
  <label>Øktnavn<input id="workname" maxlength="120" value="${esc(d.name)}" placeholder="Min økt"></label>
  <div class="row sub"><span>Bruk 0 kg for kroppsvekt. RPE er valgfritt.</span>${ib('rpe','info','Om registrering')}</div>
  ${d.items.map((i,n)=>itemCard(i,n,byId(i.exerciseId),state.workouts,used,!!d.end)).join('')}
  ${btn('picker',icon('plus')+'Legg til øvelse','outline wide')}
  <small>Utkast lagres lokalt. Kryss av hvert sett du vil ha med i historikken.</small>`
  dock.innerHTML=`<div class="fixed"><div class="row">
  ${btn('timer',icon('timer')+'<span id="restDock"></span>','outline')}${btn('finish',icon('check')+(d.end?'Lagre endringer':'Fullfør økt'),'primary grow')}</div></div>`
 }else if(state.draft&&page!=='home')dock.innerHTML=`<div class="fixed">${btn('resume',icon('play',18)+'Fortsett økt','primary wide')}</div>`
 document.body.classList.toggle('docked',!!dock.innerHTML)
 watchMoves()
 tick()
}
function go(next){
 close()
 template=null
 page=next
 if(next!=='history')filterDate=null
 render()
 window.scrollTo(0,0)
}
function newItem(exId){
 const {kg,reps}=recommendation(state.workouts,byId(exId))
 return {exerciseId:exId,sets:[{kg,reps,rpe:null,done:false}]}
}
function start(t,showPicker=true){
 if(state.draft){ask('En økt er allerede åpen','Fullfør eller forkast økten før du starter en ny.','Gå til økt',()=>go('train'));return}
 state.draft={id:id(),name:t?.name||'Min økt',start:Date.now(),end:null,items:t?t.ids.map(key=>{const item=newItem(key);if(routines.includes(t))item.sets.push({...item.sets[0]});return item}):[]}
 if(t&&nextSession(state)?.template.id===t.id)state.program.pending=state.draft.id
 persist()
 go('train')
 if(!t&&showPicker)picker()
}
function addExercise(key){
 if(template){if(!template.ids.includes(key))template.ids.push(key);return templateForm()}
 if(!state.draft)start(null,false)
 const d=state.draft
 let n=d.items.findIndex(item=>item.exerciseId===key)
 if(n<0){n=d.items.push(newItem(key))-1;persist()}
 go('train')
 $('#item-'+n).scrollIntoView({block:'center'})
}
function templateForm(){
 popup('Øktmal',`<form id="template" class="stack">${nameField('Navn på malen',template.name)}
 <div>${template.ids.map((k,n)=>exerciseRow({...byId(k),id:n},'untag','close')).join('')}</div>
 ${btn('picker',icon('plus')+'Legg til øvelse','outline')}<button class="primary">Lagre mal</button></form>`)
}
function finish(){
 const d=structuredClone(state.draft)
 d.items=d.items.map(i=>({...i,sets:i.sets.filter(s=>s.done)})).filter(i=>i.sets.length)
 if(!d.items.length)return toast('Kryss av minst ett fullført sett først.')
 const edited=d.end!==null
 const unused=state.draft.items.flatMap(i=>i.sets).filter(s=>!s.done).length
 const commit=()=>{
  d.name=d.name.trim()||'Min økt'
  d.end=d.end??Math.max(Date.now(),d.start)
  const updated={...state,workouts:[d,...state.workouts.filter(w=>w.id!==d.id)],draft:null}
  if(state.program?.pending===d.id)updated.program={...state.program,pending:null,completed:[...state.program.completed,d.id]}
  try{save(updated)}catch(e){warn(e.message);return}
  state=updated
  restEnd=0;offset=0
  go('home')
  if(edited)toast('Endringene er lagret.')
  else cooldown(d,true)
 }
 if(unused)ask('Lagre fullførte sett?',unused+' sett er ikke krysset av og blir utelatt.','Lagre økt',commit)
 else commit()
}
function cooldown(w,finished=false){
 const s=stats([w])
 popup(finished?'Økt fullført!':'Etter økten',`<div class="summary">${esc(w.name)} · ${s.sets} sett · ${s.minutes} min · ${fmt(s.volume)} kg</div>
 ${stretches(w,byId)}${btn('close','Ferdig','primary wide')}`)
}
function tick(){
 const left=Math.max(0,Math.ceil((restEnd-Date.now())/1000))
 if(restEnd&&!left){restEnd=0;toast(restLabel+' ferdig');navigator.vibrate?.(160)}
 if($('#timeleft'))$('#timeleft').textContent=left?clock(left):''
 if($('#restDock'))$('#restDock').textContent=left?clock(left):'Hvile'
 if($('#countdown'))$('#countdown').textContent=clock(left)
 if($('#elapsed')&&state.draft&&!state.draft.end)$('#elapsed').textContent=clock(Math.max(0,Math.floor((Date.now()-state.draft.start)/1000)))
 if($('.timing')&&!left){$('.timing').textContent='Ferdig';$('.timing').classList.remove('timing')}
 if($('.timing'))$('.timing').textContent=clock(left)
}
function timer(){
 popup('Hviletimer',`<div class="stack">
 <strong id="countdown"></strong><div class="actions">${[60,90,120,180].map(s=>btn('time '+s,s+' s','soft')).join('')}</div>
 <div class="actions">${btn('extra','+ 15 sek','outline')}${btn('stop','Stopp','outline')}${btn('time '+(state.rest||90),'Start','primary')}</div>
 <small>Automatisk hvile etter sett · ${state.rest?state.rest+' sek':'Av'}. Endres i innstillinger. Nedtellingen følger klokken selv om skjermen låses. Varsling krever åpen app.</small></div>`)
 tick()
}
function settings(){
 popup('Innstillinger',`<div class="stack">
 <form id="settings" class="stack">
 <label>Hvile etter sett i sekunder (0 slår av)<input type="number" inputmode="numeric" name="rest" min="0" max="3600" required value="${state.rest}"></label>
 <label>Mål for 7 dager (1–7 økter)<input type="number" inputmode="numeric" name="goal" min="1" max="7" required value="${state.goal}"></label>
 <button class="primary">Lagre innstillinger</button></form>
 <h3>Sikkerhetskopi</h3><p>Dagboken ligger i denne nettleseren. Lagre en kopi før du bytter enhet eller sletter nettleserdata. Filen er ukryptert.</p>
 ${btn('export',icon('save')+'Last ned sikkerhetskopi','outline')}
 <label>Gjenopprett fra JSON-fil<input type="file" id="import" accept=".json,application/json"></label>
 <h3>Installer Løft</h3><p>Velg «Installer app» i nettlesermenyen eller «Del» og «Legg til på Hjem-skjermen» i Safari. Åpne fra hjemskjermen før første registrering.</p>
 <small id="offline">Kontrollerer offlinebruk …</small></div>`)
 if(navigator.serviceWorker&&window.isSecureContext){
  navigator.serviceWorker.getRegistration().then(r=>{if($('#offline'))$('#offline').textContent=r?.active?'Tilgjengelig uten nett':'Offlinekopi er ikke klar ennå.'})
 }else $('#offline').textContent='Offlinebruk krever HTTPS eller lokal server på enheten.'
}
function download(){
 try{
 const raw=broken?localStorage.getItem(storageKey):JSON.stringify(state,null,2)
 if(!raw)throw Error('Ingen sikkerhetskopi tilgjengelig.')
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
 a.download='loft-'+new Date().toISOString().slice(0,10)+'.json'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
 }catch(e){toast(e.message)}
}
function click(event){
 const el=event.target.closest('[data-act]')
 if(!el)return
 const [a,k,j]=el.dataset.act.split(' ')
 const d=state.draft
 const item=d?.items[k]
 const update=()=>{persist();close();render()}
 switch(a){
  case 'nav':filterDate=null;offset=0;go(k);break
  case 'week':offset+=Number(k);render();break
  case 'day':filterDate=Number(k);go('history');break
  case 'muscles':popup('Restitusjon',recovery(log(),event.target.closest('[data-muscle]')?.dataset.muscle));break
  case 'catalog':popup('Ferdige programmer',catalog());break
  case 'split':popup(splits[k].name,splitPage(k,byId,weekdays));break
  case 'activate':{
   if(d)return toast('Fullfør eller forkast åpen økt før du bytter program.')
   const s=splits[k]
   const choose=()=>{state.program={order:s.order,days:s.days,start:Date.now(),completed:[],pending:null};update();popup(s.name,planDetails(state,log(),byId))}
   if(state.program)ask('Bytt program?','Ny rotasjon starter fra første økt. Historikken beholdes.','Bytt',choose)
   else choose()
   break
  }
  case 'motion':popup(byId(k).name,technique(byId(k)));break
  case 'program':popup('Mitt program',programForm(state));break
  case 'endProgram':ask('Avslutt program?','Tidligere økter blir beholdt.','Avslutt',()=>{state.program=null;update()},true);break
  case 'plan':popup(nextSession(state).template.name,planDetails(state,log(),byId));break
  case 'template':template=k?structuredClone(findT(k)):{id:id(),name:'',ids:[]};templateForm();break
  case 'untag':template.ids.splice(+k,1);templateForm();break
  case 'preview':{
   const t=findT(k)
   popup(t.name,`<div>${t.ids.map(key=>exerciseRow(byId(key))).join('')}</div>
    <div class="actions">${btn('start '+k,icon('play',16)+'Start økt','primary')}
    ${state.templates.includes(t)?btn('template '+k,'Rediger','outline')+ib('removeTemplate '+k,'bin','Slett mal'):''}</div>`)
   break
  }
  case 'removeTemplate':if(state.program?.order.includes(k))return toast('Fjern malen fra programmet først.')
   ask('Slett mal?','Registrerte økter blir beholdt.','Slett',()=>{state.templates=state.templates.filter(t=>t.id!==k);update()},true);break
  case 'backPick':picker(selection);break
  case 'close':if($('.pick-preview'))return picker(selection)
   close();template=null;break
  case 'yes':close();confirmFn();break
  case 'settings':settings();break
  case 'friends':social();break
  case 'signup':case 'login':popup(a==='signup'?'Opprett konto':'Logg inn',loginForm(a==='signup'));break
  case 'logout':social('logout');break
  case 'copyCode':navigator.clipboard?.writeText(account).then(()=>toast('Koden er kopiert.')).catch(()=>toast('Merk og kopier koden manuelt.'));break
  case 'accept':social('accept',{code:k});break
  case 'removeFriend':ask('Fjern forbindelsen?','Vennskapet eller forespørselen fjernes for begge.','Fjern',()=>social('remove',{code:k}),true);break
  case 'export':download();break
  case 'timer':timer();break
  case 'extra':restEnd=Math.max(restEnd,Date.now())+15000;tick();break
  case 'time':restLabel='Hvile';restEnd=Date.now()+k*1000;tick();break
  case 'stop':restEnd=0;tick();break
  case 'stretch':{
   if($('.timing')){$('.timing').textContent='20 sek';$('.timing').classList.remove('timing')}
   restLabel='Tøying';restEnd=Date.now()+20000;el.classList.add('timing');tick();break
  }
  case 'start':start(findT(k));break
  case 'resume':go('train');break
  case 'picker':picker();break
  case 'pick':previewExercise(k);break
  case 'use':addExercise(k);break
  case 'detail':popup(byId(k).name,exerciseInfo(byId(k),state.workouts,log()));break
  case 'custom':returnPicker=modal.open;popup('Egen øvelse',customForm());break
  case 'discard':ask('Forkast utkastet?',d.end?'Den opprinnelige økten beholdes.':'Registrerte sett i dette utkastet blir borte.','Forkast',()=>{if(state.program)state.program.pending=null;state.draft=null;restEnd=0;persist();go('home')},true);break
  case 'finish':finish();break
  case 'rpe':popup('Slik logger du sett','<div class="stack"><p>Bruk samme vektmåte hver gang, for eksempel per hånd for manualer. Lag en egen øvelse for et annet apparat. Skriv 0 kg for egen kroppsvekt.</p><p>RPE er opplevd anstrengelse fra 1 til 10. Ved 7 har du omtrent tre gode repetisjoner igjen, ved 8 to, ved 9 én og ved 10 ingen. La feltet stå tomt om du er usikker.</p><p>Etter to like, lette økter kan du få forslag om én ekstra repetisjon på første sett. Tilpass etter dagsform og stopp ved smerte.</p><p>Trykk på settnummeret for å fjerne et sett.</p></div>');break
  case 'remove':ask('Fjern øvelse?',byId(item.exerciseId).name+' og tilhørende sett fjernes fra utkastet.','Fjern',()=>{d.items.splice(+k,1);update()},true);break
  case 'removeSet':ask('Fjern sett '+(Number(j)+1)+'?',byId(item.exerciseId).name,'Fjern',()=>{item.sets.splice(+j,1);update()},true);break
  case 'addSet':{
   const prev=item.sets.at(-1)
   item.sets.push(prev?{...prev,rpe:null,done:false}:newItem(item.exerciseId).sets[0])
   update()
   $('#item-'+k+' .wide').scrollIntoView({block:'nearest'})
   break
  }
  case 'done':{
   const s=item.sets[j]
   if(s.kg===null||s.reps===null)return toast('Fyll inn kilo og repetisjoner. Bruk 0 kg for kroppsvekt.')
   s.done=!s.done
   if(s.done&&!d.end&&state.rest){restLabel='Hvile';restEnd=Date.now()+state.rest*1000}
   update()
   break
  }
  case 'workout':popup(findW(k).name,workoutDetails(findW(k),byId));break
  case 'cooldown':cooldown(findW(k));break
  case 'repeat':{
   const w=findW(k)
   if(d){go('train');toast('Fullfør den åpne økten først.');break}
   state.draft={id:id(),name:w.name,start:Date.now(),end:null,items:w.items.map(i=>{
    const item=newItem(i.exerciseId)
    item.sets.push(...i.sets.slice(1).map(s=>({...s,rpe:null,done:false})))
    return item
   })}
   persist();go('train');break
  }
  case 'edit':if(d){go('train');toast('Fullfør den åpne økten først.');break}
   state.draft=structuredClone(findW(k));persist();go('train');break
  case 'delete':if(d?.id===k)return toast('Avslutt redigeringen først.')
   ask('Slett økt?','Økten fjernes også fra statistikk og rekorder.','Slett',()=>{if(state.program)state.program.completed=state.program.completed.filter(id=>id!==k);state.workouts=state.workouts.filter(w=>w.id!==k);update()},true);break
 }
}
for(const node of [app,modal,dock,$('#top')])node.addEventListener('click',click)
modal.addEventListener('cancel',event=>{
 if($('.pick-preview')){event.preventDefault();picker(selection);return}
 template=null;close()
})
modal.addEventListener('submit',event=>{
 event.preventDefault()
 const f=new FormData(event.target)
 const name=f.get('name')?.trim()
 if(event.target.id==='account')return social(event.submitter.value,{name:name.toLowerCase(),password:f.get('password')})
 if(event.target.id==='invite')return social('invite',{code:f.get('code').trim().toLowerCase()})
 if(event.target.id==='program'){
  const order=f.getAll('order').filter(Boolean), days=f.getAll('day').map(Number)
  if(!order.length||!days.length)return toast('Velg minst én dag og én økt.')
  state.program=state.program?.order.join()===order.join()?{...state.program,days}:{order,days,start:Date.now(),completed:[],pending:null}
 }
 if(event.target.id==='custom'){
  const primary=f.getAll('primary'),secondary=f.getAll('secondary')
  if(!name||!primary.length)return toast('Fyll inn navn og velg minst én primær muskel.')
  if(secondary.some(m=>primary.includes(m)))return toast('Velg hver muskel bare én gang.')
  const equipment=f.get('equipment')
  if(all().some(e=>e.name.toLowerCase()===name.toLowerCase()&&e.equipment===equipment))return toast('Øvelsen finnes allerede med samme utstyr.')
  const key=id()
  state.custom.unshift({id:key,name,equipment,primary,secondary,...(f.get('motion')?{motion:f.get('motion')}:{})})
  persist()
  if(returnPicker)return addExercise(key)
  close();render();toast('Egen øvelse lagret.');return
 }
 if(event.target.id==='template'){
  if(!name||!template.ids.length)return toast('Gi malen navn og velg minst én øvelse.')
  template.name=name
  state.templates=[template,...state.templates.filter(t=>t.id!==template.id)]
  template=null
 }
 if(event.target.id==='settings'){state.rest=+f.get('rest');state.goal=+f.get('goal')}
 if(persist()){close();render();toast('Lagret')}
})
function setValue(field){
 const [i,n,key]=field.dataset.field.split(' ')
 const s=state.draft.items[i].sets[n]
 const raw=field.value.trim().replace(',','.')
 const value=Number(raw)
 const valid=/^\d+(\.\d{0,2})?$/.test(raw)&&value>=(key==='kg'?0:1)&&value<=(key==='rpe'?10:9999)&&(key!=='reps'||Number.isInteger(value))
 field.setAttribute('aria-invalid',String(raw!==''&&!valid))
 s[key]=valid?value:null
 if(!valid&&(key!=='rpe'||raw!=='')){
  s.done=false
  field.closest('.sets').classList.remove('done')
  const tick=field.closest('.sets').querySelector('.tick')
  tick.setAttribute('aria-label','Fullfør sett '+(+n+1))
 }
 persist()
}
document.addEventListener('input',event=>{
 const input=event.target
 if(input.id==='query')results()
 if(input.id==='workname'){state.draft.name=input.value;persist()}
 if(input.closest('#template')&&input.name==='name')template.name=input.value
 if(input.dataset.field)setValue(input)
})
app.addEventListener('focusin',e=>{if(e.target.dataset.field||e.target.id==='workname')e.target.select()})
app.addEventListener('focusout',e=>{
 if(e.target.getAttribute('aria-invalid')==='true'){
  e.target.value=''
  toast('Ugyldig verdi fjernet. Bruk hele reps og RPE fra 1 til 10.')
 }
})
document.addEventListener('change',async event=>{
 const input=event.target
 if(input.id==='group')results()
 if(input.id==='progressEx'){chosen=input.value;render()}
 if(input.id==='metric'){metric=input.value;render()}
 if(input.id==='import'&&input.files[0]){
  try{
   if(input.files[0].size>10_000_000)throw Error('Filen er for stor.')
   pending=parseBackup(await input.files[0].text())
   ask('Erstatt dagboken?',`Filen har ${pending.workouts.length} økter og ${pending.custom.length} egne øvelser. Alt på denne enheten, inkludert utkast, erstattes. Lag en kopi først hvis du vil beholde dagens data.`,'Gjenopprett',()=>{
    try{
     save(pending,{restore:true})
     state=pending;broken=false;$('#warning').hidden=true;restEnd=0;go('home');toast('Dagboken er gjenopprettet.')
    }catch(e){warn(e.message)}
   },true)
  }catch(e){input.value='';toast(e.message)}
 }
})
window.addEventListener('storage',e=>{
 if(e.key===activeKey)location.reload()
 else if(e.key===storageKey)warn('Dagboken er endret i en annen fane. Last inn siden på nytt.')
})
render()
const directDemo=exercises.find(ex=>ex.id===new URLSearchParams(location.search).get('demo'))
if(directDemo){
 go('gym')
 popup(directDemo.name,exerciseInfo(directDemo,state.workouts,log()))
 history.replaceState(null,'',location.pathname)
}
setInterval(tick,500)
if('serviceWorker' in navigator&&!document.querySelector('script[data-bridge-origin]'))navigator.serviceWorker.register('./sw.js').catch(()=>warn('Offlinekopien kunne ikke lagres. Prøv på nytt med nett.'))
