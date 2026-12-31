import {btn,esc,icon} from './ui.js'
export const preview=!!document.querySelector('script[data-bridge-origin]')
export const activeKey='loft-konto'
export function activeDiary(){
 try {
  const local=localStorage.getItem(activeKey)
  return /^[0-9a-f]{16}$/.test(local)?local:null
 }catch{return null}
}
export async function request(route,body={}){
 let response
 try{
  response=await fetch('./api/'+route,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})
 }catch{throw Error('Kontakt med kontotjenesten mangler. Dagboken kan brukes uten nett.')}
 if(!response.headers.get('content-type')?.includes('application/json'))throw Error('Kontotjenesten er ikke tilgjengelig her.')
 const result=await response.json()
 if(!response.ok)throw Error(result.error||'Prøv igjen.')
 return result
}
export function loginForm(create=false){
 return `<form id="account" data-private class="stack">
 <p>Bruk e-post for Supabase Auth i testprosjektet. Bruk et navn uten @ for en lokal konto. Hver konto har en egen dagbok i denne nettleseren. Gjestedagboken beholdes separat.</p>
 <label>E-post eller lokalt brukernavn<input autocomplete="username" autocapitalize="none" name="name" required maxlength="254" minlength="3"></label>
 <label>Passord<input type="password" name="password" required minlength="12" maxlength="128" autocomplete="${create?'new-password':'current-password'}"></label>
 <small>Minst 12 tegn. Bruk et unikt passord. Det finnes ingen automatisk tilbakestilling.</small>
 <button class="primary" value="${create?'signup':'login'}">${create?'Opprett konto':'Logg inn'}</button>
 ${btn(create?'login':'signup',create?'Har du konto? Logg inn':'Opprett konto','link')}
 </form>`
}
export function friendPanel(me){
 const group=(type,label)=> {
  const list=me.links.filter(f=>f.type===type)
  if(!list.length&&type!=='friend')return ''
  return '<h3>'+label+' · '+list.length+'</h3>'+list.map(f=>`<div class="row entry"><b>${esc(f.name)}</b><div class="inline">
  ${type==='received'?btn('accept '+f.code,'Godta','soft'):''}
  ${btn('removeFriend '+f.code,type==='received'?'Avslå':type==='sent'?'Trekk tilbake':'Fjern','link')}</div></div>`).join('')
 }
 return `<div data-private class="stack">
 <div class="row"><b>@${esc(me.name)}</b>${btn('logout','Logg ut','link')}</div>
 <div class="summary"><small>Din vennekode</small><div class="row"><b>${me.code}</b>${btn('copyCode','Kopier','link')}</div></div>
 <p>Del koden med en venn på samme server. Bare brukernavn og vennekode vises. Økter deles ikke.</p>
 <form id="invite" class="stack"><label>Vennens kode<input required name="code" autocomplete="off" maxlength="16" autocapitalize="none"></label><button class="primary">Send venneforespørsel</button></form>
 ${group('received','Mottatt')}${group('sent','Sendt')}${group('friend','Venner')}
 ${btn('friends',icon('repeat',18)+'Oppdater','outline')}</div>`
}
