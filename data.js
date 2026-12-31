import {routines} from './splits.js'
import { exercises, muscles, presets } from './library.js'

export let storageKey = 'treningsdagbok.v1'
export function switchDiary(code){
  storageKey='treningsdagbok.v1'+(code?'.'+code:'')
  return load()
}

export function empty() {
  return { version: 1, workouts: [], templates: [], custom: [], draft: null, rest: 90, goal: 3, program: null }
}

function check(valid, field) {
  if (!valid) throw new Error('Ugyldige treningsdata. Kontroller ' + field + '.')
}

function shape(obj, fields, label) {
  check(obj && typeof obj === 'object' && !Array.isArray(obj)
    && Object.keys(obj).length === fields.length
    && fields.every(key => Object.hasOwn(obj, key)), label)
}

const isId = value => typeof value === 'string' && /^[a-z0-9-]{1,100}$/.test(value)
const isText = (value, allowBlank = false) =>
  typeof value === 'string' && value.length <= 120 && (allowBlank || value.trim().length > 0)
const between = (n, lower, upper) => Number.isFinite(n) && n >= lower && n <= upper
const integer = (n, lower, upper) => Number.isInteger(n) && between(n, lower, upper)

function validateSet(set, draft) {
  shape(set, ['kg', 'reps', 'rpe', 'done'], 'settet')
  check(set.done === true || (draft && set.done === false), 'avkryssing av sett')
  const pending = !set.done
  check((pending && set.kg === null) || between(set.kg, 0, 9999), 'vekten')
  check((pending && set.reps === null) || integer(set.reps, 1, 9999), 'repetisjonene')
  check(set.rpe === null || between(set.rpe, 1, 10), 'anstrengelsen')
}

function validateWorkout(workout, ids, draft = false) {
  shape(workout, ['id', 'name', 'start', 'end', 'items'], 'økten')
  check(isId(workout.id) && isText(workout.name, draft), 'øktnavnet og øktens ID')
  check(integer(workout.start, 0, 8640000000000000)
    && ((draft && workout.end === null)
      || integer(workout.end, workout.start, 8640000000000000)), 'tidspunktene')
  check(Array.isArray(workout.items) && (draft || workout.items.length), 'øvelsene i økten')
  for (const item of workout.items) {
    shape(item, ['exerciseId', 'sets'], 'øvelsen i økten')
    check(ids.has(item.exerciseId), 'øvelsens ID')
    check(Array.isArray(item.sets) && (draft || item.sets.length), 'settene')
    for (const set of item.sets) validateSet(set, draft)
  }
}

// Import og lokal lagring bruker samme skjema. Et utkast kan inneholde tomme felt,
// men kun avkryssede sett med gyldige tall kan havne i historikken.
function validate(state) {
  check(state?.version === 1, 'filversjonen')
  shape(state, Object.keys(empty()), 'filformatet')
  check(integer(state.rest, 0, 3600) && integer(state.goal, 1, 7), 'hviletid og ukemål')
  check([state.workouts, state.custom, state.templates].every(Array.isArray), 'listene')

  const ids = new Set(exercises.map(exercise => exercise.id))
  for (const ex of state.custom) {
    if('motion' in ex)check(exercises.some(e=>e.id===ex.motion),'animasjon')
    shape(ex, [...('motion' in ex?['motion']:[]),'id', 'name', 'equipment', 'primary', 'secondary'], 'egen øvelse')
    check(isId(ex.id) && !ids.has(ex.id), 'ID for egen øvelse')
    check(isText(ex.name) && isText(ex.equipment), 'øvelsesnavn og utstyr')
    check(Array.isArray(ex.primary) && ex.primary.length && Array.isArray(ex.secondary), 'muskelgruppene')
    const groups = ex.primary.concat(ex.secondary)
    check(groups.every(key => typeof key === 'string' && Object.hasOwn(muscles, key))
      && new Set(groups).size === groups.length, 'muskelgruppene')
    ids.add(ex.id)
  }

  const templates = new Set()
  for (const template of state.templates) {
    shape(template, ['id', 'name', 'ids'], 'øktmalen')
    check(isId(template.id) && !templates.has(template.id) && isText(template.name), 'øktmalens navn og ID')
    check(Array.isArray(template.ids) && template.ids.length
      && template.ids.every(id => ids.has(id)), 'øvelsene i malen')
    templates.add(template.id)
  }
  const workouts = new Set()
  for (const workout of state.workouts) {
    validateWorkout(workout, ids)
    check(!workouts.has(workout.id), 'dupliserte økter')
    workouts.add(workout.id)
  }
  if (state.draft !== null) {
    validateWorkout(state.draft, ids, true)
    // Ved redigering finnes den opprinnelige økten til endringene bekreftes.
    check(workouts.has(state.draft.id) === (state.draft.end !== null), 'koblingen til økten som redigeres')
  }
  const p=state.program
  if(p!==null){
    shape(p,['order','days','start','completed','pending'],'program')
    check(Array.isArray(p.order)&&p.order.length>0&&p.order.length<=6&&p.order.every(id=>templates.has(id)||[...presets,...routines].some(t=>t.id===id)), 'øktrekkefølge')
    check(Array.isArray(p.days)&&p.days.length>0&&p.days.length<=7&&p.days.every(d=>integer(d,0,6)), 'treningsdager')
    check(integer(p.start,0,8640000000000000)&&Array.isArray(p.completed)&&p.completed.every(id=>workouts.has(id)), 'programhistorikk')
    check(p.pending===null||(isId(p.pending)&&state.draft?.id===p.pending),'planlagt økt')
  }
  return state
}

export function parseBackup(jsonString) {
  let state
  try {
    state = JSON.parse(jsonString)
  } catch {
    throw new Error('Kunne ikke lese treningsdata. Velg en gyldig JSON-fil.')
  }
  if(state?.version===1&&!Object.hasOwn(state,'program'))state.program=null
  return validate(state)
}

// undefined betyr at lesingen ikke er utført eller er blokkert. null er tom lagring.
let lastRead
let unreadable = false

function read() {
  try {
    return globalThis.localStorage.getItem(storageKey)
  } catch {
    throw new Error('Ingen tilgang til lokal lagring. Sjekk nettleserinnstillingene.')
  }
}

export function load() {
  lastRead = undefined
  lastRead = read()
  unreadable = true
  const state = lastRead === null ? empty() : parseBackup(lastRead)
  unreadable = false
  return state
}

export function save(state, { restore = false } = {}) {
  if (lastRead === undefined || (unreadable && !restore)) {
    throw new Error('Kunne ikke lese lagrede data. Ingen data er overskrevet.')
  }
  const json = JSON.stringify(validate(state))
  // Oppdag utdaterte faner så tett på skrivingen som mulig. localStorage
  // har ikke atomisk les-og-skriv på tvers av faner.
  if (read() !== lastRead) {
    throw new Error('Data er endret i en annen fane. Last siden på nytt før du fortsetter.')
  }
  try {
    globalThis.localStorage.setItem(storageKey, json)
  } catch {
    throw new Error('Kunne ikke lagre. Ta en sikkerhetskopi og sjekk tilgjengelig plass.')
  }
  lastRead = json
  unreadable = false
}

export function history(workouts, exerciseId) {
  const entries = []
  for (const workout of workouts) {
    if (workout.end === null) continue
    const sets = workout.items.filter(item => item.exerciseId === exerciseId)
      .flatMap(item => item.sets.filter(set => set.done))
    if (sets.length) entries.push({ workout, sets })
  }
  return entries.sort((a, b) => b.workout.end - a.workout.end)
}

const rounded = n => Math.round(n * 100) / 100

export function stats(workouts) {
  let count = 0, duration = 0, volume = 0, sets = 0
  for (const workout of workouts) {
    if (workout.end === null) continue
    count++
    duration += workout.end - workout.start
    for (const item of workout.items) {
      for (const set of item.sets) {
        if (!set.done) continue
        sets++
        volume += set.kg * set.reps
      }
    }
  }
  return { count, minutes: Math.round(duration / 60000), volume: rounded(volume), sets }
}

export function records(workouts, exerciseId) {
  const best = { kg: 0, reps: 0, volume: 0 }
  for (const { sets } of history(workouts, exerciseId)) {
    let volume = 0
    for (const set of sets) {
      best.kg = Math.max(best.kg, set.kg)
      best.reps = Math.max(best.reps, set.reps)
      volume += set.kg * set.reps
    }
    best.volume = Math.max(best.volume, rounded(volume))
  }
  return best
}
