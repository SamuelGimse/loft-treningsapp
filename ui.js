const paths={
 friends:'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17 4a4 4 0 0 1 0 7M22 21v-2q0-4-4-5',
 home:'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',
 gym:'m6 6 12 12M3 8l5-5 3 3-5 5zM13 18l5-5 3 3-5 5zM2 5l3-3M19 22l3-3',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
 graph:'M3 20V11m6 9V4m6 16v-7m6 7V8',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
 timer:'M20.5 14a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0M10 2h4M12 14l3-4M18.5 7.5l2-2',
 settings:'M10 2h4l.7 2.7 2.2 1.2 2.6-.7 2 3.5-2 2v2.6l2 2-2 3.5-2.6-.7-2.2 1.2L14 22h-4l-.7-2.7-2.2-1.2-2.6.7-2-3.5 2-2v-2.6l-2-2 2-3.5 2.6.7 2.2-1.2zM15.3 12a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M3 10h18M8 3v4m8-4v4',
 plus:'M5 12h14M12 5v14',close:'m6 6 12 12M18 6 6 18',
 play:'M7 5.2Q7 4 8.2 4.6L19 11.4q1 .6 0 1.2L8.2 19.4Q7 20 7 18.8Z',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',
 arrow:'M4 12h16m-6-6 6 6-6 6',check:'m4 12 5 5L20 6',
 weight:'M10 8a3 3 0 1 1 4 0M6 8h12l3 13H3Z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.5',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 bin:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
 repeat:'M3 11V8q0-3 3-3h14l-3-3m3 3-3 3M21 13v3q0 3-3 3H4l3 3m-3-3 3-3',
 award:'M18 8a6 6 0 1 1-12 0 6 6 0 1 1 12 0M8 13 6 22l6-3 6 3-2-9',
 save:'M12 3v12m-5-5 5 5 5-5M4 15v6h16v-6',
 spark:'m10 3 2.4 6.6L19 12l-6.6 2.4L10 21l-2.4-6.6L1 12l6.6-2.4zM19 2v5m-2.5-2.5h5'
}
export function icon(key,size=21) {
 return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${key==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`
}
export const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export const btn=(action,body,cls='',label='')=>`<button type="button" data-act="${action}" class="${cls}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''}>${body}</button>`
export const ib=(action,key,label,cls='')=>btn(action,icon(key),'round '+cls,label)
export const fmt=n=>Number(n).toLocaleString('nb-NO',{maximumFractionDigits:2})
export const date=(d,options={day:'numeric',month:'short',year:'numeric'})=>new Date(d).toLocaleDateString('nb-NO',options)
export function clock(s) {
 const pad=v=>String(v).padStart(2,'0')
 return (s>=3600?Math.floor(s/3600)+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)
}
