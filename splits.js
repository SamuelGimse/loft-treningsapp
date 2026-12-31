import {btn,icon} from './ui.js'
const sessions={
 a:'Helkropp A|kneb benk roing rumensk deadbug',
 b:'Helkropp B|mark skulder nedtrekk utfall pushups',
 c:'Helkropp C|bein skra-man enarm hip side situps',
 d:'Manualer A|utfall hantelpress enarm skulder deadbug',
 e:'Manualer B|bulgarsk skra-man bak hammercurl bro',
 f:'Apparat A|bein brystpress nedtrekk laarcurl press',
 g:'Apparat B|strekk roing pec laarcurl ta pushdown',
 h:'Hjemme A|egen pushups strikkro bro deadbug',
 i:'Hjemme B|utfall strikkro pushups situps bro',
 u:'Overkropp A|benk roing militaer nedtrekk curl pushdown',
 v:'Overkropp B|skra-man pullups hantelpress enarm side hammercurl',
 l:'Underkropp A|kneb rumensk utfall ta deadbug',
 m:'Underkropp B|mark bein hip laarcurl ta',
 p:'Push A · press|benk skulder flyes side pushdown',
 q:'Push B · press|skra brystpress militaer side fransk',
 r:'Pull A · trekk|nedtrekk roing face curl wrist',
 s:'Pull B · trekk|chins enarm bak hammercurl kabelcurl',
 x:'Bryst og rygg|benk nedtrekk skra-man roing flyes',
 y:'Skuldre og armer|skulder side bak stangcurl pushdown',
 j:'Bryst|benk skra-man pec pushups',
 k:'Rygg|pullups roing enarm rygghev',
 n:'Skuldre|militaer side face bak',
 o:'Armer|smal curl pushdown hammercurl wrist',
 t:'Overkropp · apparat|brystpress nedtrekk press roing pushdown',
 w:'Underkropp · apparat|bein laarcurl strekk ta',
 z:'Bein og sete|hip bulgarsk rumensk ta deadbug'
}
export const routines=Object.entries(sessions).map(([key,row])=>{
 const [name,list]=row.split('|')
 return {id:'split-'+key,name,ids:list.split(' ')}
})
const patterns=[
 ['Helkropp · basis','ab'],['Helkropp · manualer','de'],['Helkropp · apparat og kabel','fg'],['Hjemme · strikk og manualer','hi'],
 ['Helkropp · variert','abc'],['Push / Pull / Legs','prl'],['Overkropp / underkropp / helkropp','ulc'],['Arnold-splitt','xyl'],
 ['Overkropp / underkropp','ulvm'],['Apparat og kabel · over/under','twtw'],['Push / Pull / Legs + helkropp','prla'],['Over/under · setefokus','uzvl'],
 ['PPL + over/under','prlvm'],['Klassisk femsplitt','jklno'],['Over/under + Arnold','ulxym'],
 ['Push / Pull / Legs × 2','prlqsm'],['Arnold-splitt × 2','xylxym'],['PPL + Arnold','prlxym']
]
export const splits=patterns.map(([name,keys])=>({name,order:[...keys].map(k=>'split-'+k),days:({2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,4,5],6:[0,1,2,3,4,5]})[keys.length]}))
export function catalog(){
 return '<p>Velg en splitt og se alle øktene før du bytter. Begynn gjerne med to dager og øk etter behov.</p>'+[2,3,4,5,6].map(n=>'<h3 class="split-title">'+n+' dager i uken</h3>'+splits.map((s,i)=>s.order.length===n?btn('split '+i,'<span class="grow">'+s.name+'</span>'+icon('right'),'listrow'):'').join('')).join('')
}
export function splitPage(i,byId,weekdays){
 const s=splits[i]
 return `<div class="stack">${btn('catalog','‹ Alle programmer','link')}
 <p>Forslag · 2 arbeidssett per øvelse, 8–12 kontrollerte repetisjoner med god margin. Bruk færre ved behov og tilpass etter dagsform.</p>
 ${s.order.map((id,n)=>{
 const t=routines.find(r=>r.id===id)
 return '<div><b>'+weekdays[s.days[n]]+' · '+t.name+'</b><small>'+t.ids.map(k=>byId(k).name).join(' · ')+'</small></div>'
 }).join('')}
 ${btn('activate '+i,'Velg program','primary')}</div>`
}