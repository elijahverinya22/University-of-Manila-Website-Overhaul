import { programs } from './content.js'

// UM publishes some seven-digit numbers. Keep those as printed in the directory.
export const official = {
  directory: 'https://www.um.edu.ph/contact-us/',
  admissions: 'https://www.um.edu.ph/academics/admissions/',
  aid: 'https://www.um.edu.ph/academics/scholarships/',
  academic: 'https://www.um.edu.ph/academics/',
  students: 'https://www.um.edu.ph/students/',
  alumni: 'https://www.um.edu.ph/alumni/',
}

// Source: UM Contact > Office Directory. Campus location and published lines.
export const offices = [
  ['Registrar, scholarships & records','Ground floor, Annex Building','5310-0247 / 5310-0177','Enrollment, transcripts, transfer documents, financial aid'],
  ['Accounting & finance','Ground floor, Annex Building','5310-9627','Tuition, payments and fees'],
  ['Student affairs','1st floor, Noli-Fili Building','735-5256','Student life and community extension'],
  ['Computer Science & Information Technology','3rd floor, ABE Building','733-5603 / 735-5256','Computing'],
  ['Business Administration & Accountancy','4th floor, Noli-Fili Building','734-9678','Business'],
  ['Engineering','3rd floor, Annex Building','735-5085','Engineering'],
  ['Graduate Studies','Ground floor, Noli-Fili Building','735-5256','Master’s and doctoral programs'],
  ['Elementary & High School','Ground floor, High School and Elementary Building','735-8766','Principal’s office'],
  ['College of Law','2nd floor, ABE Building','735-5102','Law'],
  ['Criminology','2nd floor, Noli-Fili Building','848-8101','Criminology'],
  ['Education & Research','2nd floor, Noli-Fili Building','735-5256','Teacher education and research'],
  ['Liberal Arts','2nd floor, Noli-Fili Building','735-5256','Liberal arts'],
  ['Hotel & Restaurant Management','Acatour Cafe, Dr. Ma. Corazon Ramona De Los Santos Building','735-5094 / 735-5256','Hospitality'],
  ['Library & museum','2nd floor, Annex Building','735-5098','Central library'],
  ['Guidance & counselling','1st floor, Noli-Fili Building','735-5256','Student support'],
  ['Medical & dental clinic','1st floor, Main Building','735-5094','Campus health services'],
  ['Athletics','Ground floor, New Physical Education Building','733-8766','Sports'],
  ['Alumni affairs','Ground floor, Annex Building','735-5085','Alumni membership'],
].map(([title, location, phone, topic])=>({title,location,phone,topic}))

// Search aliases direct a visitor to the relevant college. They do not certify a degree title.
const fields = {
  'College of Computer Science': ['BSCS CS BScs BS Computer Science IT BSIT Information Technology programming software coding',3,'Algorithms, software design and computing systems'],
  'College of Business Administration': ['BSBA BSA BS Business Administration accountancy marketing management',4,'Organizations, markets and business decisions'],
  'College of Engineering': ['engineering technology design',5,'Applied mathematics, design and problem solving'],
  'College of Law': ['law JD legal',8,'Legal reasoning and advocacy'],
  'College of Criminology': ['BS Criminology criminal justice',9,'Criminal justice and public safety'],
  'College of Education': ['education teaching BSED BEED',10,'Learning, teaching and classroom practice'],
  'College of Liberal Arts': ['liberal arts BA humanities',11,'Humanities, culture and communication'],
  'College of Hospitality Management': ['hotel restaurant hospitality BSHM HRM',12,'Guest services and hospitality operations'],
  'School of Foreign Service': ['diplomacy international relations',0,'Diplomacy and international relations'],
}
const degrees = ['EdD','DPA','MBA','LLM','MPA','MAEd','MA Political Science','MA History']
export const catalog = programs.flatMap(group=>group.items.map((name,index)=>{
  const graduate = group.level === 'Graduate'
  const college = group.level === 'Undergraduate'
  const [aliases, office, focus] = fields[name] ?? (graduate
    ? [degrees[index],6,name.replace(/^(Master|Doctor) of (Arts in )?/,'')]
    : ['',college ? 0 : 7, college ? name : name + ' education'])
  return {name, level:group.level, id:name.toLowerCase().replace(/[^a-z0-9]+/g,'-'),
    office:offices[office], focus, aliases, college, graduate, note:group.note}
}))

export function matches(query, ...values) {
  const words = s => s.toLowerCase().match(/[a-z0-9]+/g) || []
  const haystack = words(values.filter(Boolean).join(' '))
  const tokens = words(query)
  return (!query.trim() || tokens.length > 0) && tokens.every(t =>
    haystack.some(w => t.length <= 2 ? w === t : w.startsWith(t)))
}
export const findPrograms = q => catalog.filter(p=>matches(q,p.name,p.level,p.aliases,p.focus))
export const officeLink = o => '#directory/' + offices.indexOf(o)
export const programLink = p => '#programs/'+p.id

export const pages = {
  top:'Home', programs:'Program finder', admissions:'Admission planner', tuition:'Tuition & scholarships',
  events:'Academic calendar', campus:'Campus gallery', directory:'Office directory', contact:'Visit & contact',
  story:'Our history', ideals:'Mission & values', services:'Student services', compare:'Compare programs',
}
export const shortcuts = [
  ['programs','Explore programs','cap','courses degrees colleges'],
  ['admissions','Admission requirements','list','apply enrollment freshman transferee application documents'],
  ['tuition','Tuition & scholarships','wallet','how much fees financial aid cost magkano'],
  ['events','Academic calendar','calendar','dates schedule events test entrance examination'],
  ['services','Student services','book','library guidance alumni student affairs'],
  ['contact','Visit campus','pin','where is um visit contact directions map address phone email'],
  ['directory','Office directory','hall','departments contact calls numbers'],
  ['story','Our history','hall','founding founder established 1913'],
  ['ideals','Mission & values','book','vision accreditation motto'],
  ['campus','Campus gallery','pin','photos buildings student life tour facilities'],
]
export function searchSite(query) {
  const clean = query.toLowerCase().replace(/\b(how|do|i|the|for|a|what|is|where|to|of|um|can|find|are|my|get)\b/g,' ').trim()
  const q = clean || query
  const results = shortcuts.filter(([id,title,,tags])=>matches(q,title,tags,pages[id])).map(([id,title])=>[title,'Quick link','#'+id])
  if (!q.trim()) return results.slice(0,6)
  return [...results,...findPrograms(q).map(p=>[p.name,p.level,programLink(p)]),
    ...offices.filter(o=>matches(q,o.title,o.location,o.topic)).map(o=>[o.title,'Office',officeLink(o)])]
}
