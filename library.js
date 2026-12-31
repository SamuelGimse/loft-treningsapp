export const muscles = {
  bryst:'Bryst', rygg:'Øvre rygg', skuldre:'Skuldre', biceps:'Biceps', triceps:'Triceps',
  underarmer:'Underarmer', mage:'Mage', korsrygg:'Korsrygg', sete:'Sete',
  forside:'Forside lår', bakside:'Bakside lår', legger:'Legger'
}
export const equipment = ['Vektstang','Manualer','Apparat','Kabel','Kroppsvekt','Kettlebell','Strikk','Annet']
const list = [
 ['benk','Benkpress',0,'bryst','triceps skuldre'],
 ['hantelpress','Benkpress med manualer',1,'bryst','triceps skuldre'],
 ['skra','Skrå benkpress',0,'bryst','skuldre triceps'],
 ['skra-man','Skråpress med manualer',1,'bryst','skuldre triceps'],
 ['brystpress','Brystpress',2,'bryst','skuldre triceps'],
 ['flyes','Flyes i kabel',3,'bryst','skuldre'],
 ['pec','Pec deck',2,'bryst','skuldre'],
 ['pushups','Armhevinger',4,'bryst','skuldre triceps mage'],
 ['dips','Dips',4,'triceps bryst','skuldre'],
 ['militaer','Militærpress',0,'skuldre','triceps mage'],
 ['skulder','Skulderpress',1,'skuldre','triceps'],
 ['press','Skulderpress i apparat',2,'skuldre','triceps'],
 ['side','Sidehev',1,'skuldre','rygg'],
 ['bak','Omvendt flyes',1,'skuldre','rygg'],
 ['face','Face pulls',3,'skuldre rygg','biceps'],
 ['pullups','Pull-ups',4,'rygg','biceps underarmer'],
 ['chins','Chin-ups',4,'rygg biceps','underarmer'],
 ['nedtrekk','Nedtrekk',3,'rygg','biceps underarmer'],
 ['roing','Sittende roing',3,'rygg','biceps skuldre'],
 ['stangro','Stangroing',0,'rygg','biceps korsrygg'],
 ['enarm','Enarmsroing',1,'rygg','biceps skuldre'],
 ['strikkro','Roing med strikk',6,'rygg','biceps skuldre'],
 ['rygghev','Rygghev',4,'korsrygg','sete bakside'],
 ['curl','Bicepscurl',1,'biceps','underarmer'],
 ['hammercurl','Hammercurl',1,'biceps underarmer',''],
 ['stangcurl','Stangcurl',0,'biceps','underarmer'],
 ['kabelcurl','Bicepscurl i kabel',3,'biceps','underarmer'],
 ['pushdown','Tricepspress med tau',3,'triceps',''],
 ['fransk','Franskpress',0,'triceps',''],
 ['smal','Smal benkpress',0,'triceps','bryst skuldre'],
 ['kneb','Knebøy',0,'forside sete','bakside korsrygg mage'],
 ['egen','Knebøy uten vekt',4,'forside sete','bakside'],
 ['front','Frontbøy',0,'forside','sete mage'],
 ['goblet','Goblet squat',5,'forside sete','mage'],
 ['utfall','Utfall',1,'forside sete','bakside legger'],
 ['bulgarsk','Bulgarsk splittknebøy',1,'forside sete','bakside'],
 ['bein','Beinpress',2,'forside sete','bakside'],
 ['strekk','Beinstrekk',2,'forside',''],
 ['laarcurl','Lårcurl',2,'bakside','legger'],
 ['mark','Markløft',0,'sete bakside','korsrygg forside underarmer rygg'],
 ['rumensk','Rumensk markløft',0,'bakside sete','korsrygg underarmer'],
 ['hip','Hip thrust',0,'sete','bakside'],
 ['bro','Seteløft',4,'sete','bakside'],
 ['ta','Stående tåhev',2,'legger',''],
 ['swing','Kettlebell-sving',5,'sete bakside','mage korsrygg'],
 ['situps','Situps',4,'mage',''],
 ['crunch','Kabelcrunch',3,'mage',''],
 ['deadbug','Dead bug',4,'mage',''],
 ['beinhev','Hengende beinhev',4,'mage','underarmer'],
 ['wrist','Håndleddscurl',1,'underarmer','']
]
export const exercises = list.map(([id,name,index,p,s])=>({
  id,name,equipment:equipment[index],primary:p.split(' '),secondary:s?s.split(' '):[]
}))
export const presets = [
 {id:'full',name:'Helkropp',ids:['kneb','benk','roing','rumensk','skulder','deadbug']},
 {id:'upper',name:'Overkropp',ids:['benk','nedtrekk','skulder','roing','curl','pushdown']},
 {id:'lower',name:'Underkropp',ids:['kneb','rumensk','bein','laarcurl','ta']}
]