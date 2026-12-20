// Rule-based FAQ "brain" for the campus assistant. No external API: every
// answer is built from content.js so the bot never says anything the site doesn't.
import {
  admissionSteps, applicantTypes, contact, programs, scholarships,
  timeline, tuitionRange, university,
} from './content.js'

const reqs = (id) => applicantTypes.find((t) => t.id === id).requirements.map((r) => `• ${r}`).join('\n')
const progs = (level) => programs.find((p) => p.level === level).items.join(', ')

export const intents = [
  { keys: ['transfer', 'transferee', 'shift from'],
    answer: () => `Transferees are accepted in exceptionally meritorious cases:\n${reqs('transferee')}`, link: '#admissions' },
  { keys: ['foreign', 'international', 'passport', 'abroad'],
    answer: () => `For foreign students:\n${reqs('foreign')}`, link: '#admissions' },
  { keys: ['cross-enroll', 'cross enroll', 'crossenroll', 'permit'],
    answer: () => `Cross-enrollees:\n${reqs('cross')}`, link: '#admissions' },
  { keys: ['summer'],
    answer: () => 'Summer classes are for students with deficiencies or back subjects. The regular load is 9 units (12 if you graduate that summer and took no overload). Classes run Monday–Saturday for 31 days.' },
  { keys: ['kailangan', 'requirement', 'documents', 'form 138', 'report card', 'good moral', 'need to bring'],
    answer: () => `Freshman requirements:\n${reqs('freshman')}\n\nOther applicant types differ. Pick yours in the Admissions helper.`, link: '#admissions' },
  { keys: ['paano mag enroll', 'paano mag-apply', 'apply', 'admission', 'enroll', 'application', 'entrance exam', 'how to get in'],
    answer: () => `The UM admission process has 5 steps:\n${admissionSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}`, link: '#admissions' },
  { keys: ['magkano', 'bayad', 'tuition', 'fee', 'cost', 'how much', 'price', 'magkano'],
    answer: () => `Tuition is roughly ₱${tuitionRange.min.toLocaleString()}–₱${tuitionRange.max.toLocaleString()} per semester for many programs. The estimator in Admissions shows what scholarships could take off.`, link: '#tuition' },
  { keys: ['scholar', 'discount', 'grant', 'free tuition', 'valedictorian', 'salutatorian'],
    answer: () => `UM offers ${scholarships.length}+ scholarships and discounts, including:\n${scholarships.slice(0, 6).map((s) => `• ${s.name}: ${s.benefit}`).join('\n')}\n…and more in the Admissions helper.`, link: '#tuition' },
  { keys: ['graduate', 'master', 'doctor', 'mba', 'phd', 'postgrad'],
    answer: () => `Graduate programs: ${progs('Graduate')}.`, link: '#colleges/school-of-graduate-studies' },
  { keys: ['elementary', 'high school', 'basic ed', 'grade school'],
    answer: () => `Basic Education: ${programs[0].note}`, link: '#colleges/elementary-and-high-school' },
  { keys: ['program', 'course', 'college', 'degree', 'major', 'engineering', 'law', 'criminology', 'computer', 'nursing', 'business', 'education', 'hospitality', 'foreign service', 'liberal arts'],
    answer: (q) => {
      if (q.includes('nursing')) return `I don’t see Nursing among UM’s current colleges. Undergraduate colleges: ${progs('Undergraduate')}.`
      return `Explore all 10 Colleges & Schools (including leadership, attributes, outcomes, and careers): ${progs('Undergraduate')}.`
    }, link: '#colleges' },
  { keys: ['alumni', 'umaa', 'graduate association', 'tracer'],
    answer: () => 'The University of Manila Alumni Association (UMAA) connects graduates worldwide. Visit the Alumni page for objectives, achievements, and membership registration.', link: '#alumni' },
  { keys: ['library', 'opac', 'clinic', 'medical', 'dental', 'guidance', 'counseling', 'services', 'athletics', 'varsity'],
    answer: () => 'All 8 student services — Registrar, Accounting, Student Affairs, Library & OPAC, Guidance, Medical & Dental Clinic, Athletics, and Alumni Affairs — are listed in full on the Student Services page.', link: '#services' },
  { keys: ['student life', 'organizations', 'clubs', 'intramurals', 'chapel', 'mass', 'educ day', 'blood donation', 'current students', 'students'],
    answer: () => 'Explore Student Development Programs, Campus Events, weekly Thursday masses, and support services on the Students page.', link: '#students' },
  { keys: ['kailan', 'event', 'calendar', 'schedule', 'when is', 'anniversary', 'graduation', 'commencement'],
    answer: () => 'View upcoming academic dates, examinations, and campus events in our Academic Calendar.', link: '#events' },
  { keys: ['saan', 'address ng', 'where', 'address', 'location', 'located', 'map', 'directions'],
    answer: () => `We’re at ${contact.address}.`, link: '#contact' },
  { keys: ['phone', 'call', 'number', 'contact', 'mobile'],
    answer: () => `Call ${contact.phones.join(' / ')} or text ${contact.mobiles.join(' / ')}.`, link: '#contact' },
  { keys: ['email', 'mail'],
    answer: () => `Email us at ${contact.email}.`, link: '#contact' },
  { keys: ['history', 'founded', 'founder', 'when was', 'how old', 'established'],
    answer: () => `UM was founded on ${timeline[0].date} in Intramuros as the Instituto de Manila, and became the University of Manila on November 3, 1921.`, link: '#story' },
  { keys: ['president', 'head', 'chairman', 'who runs'],
    answer: () => university.leadership.map((l) => `${l.name}: ${l.role}`).join('\n'), link: '#story' },
  { keys: ['motto', 'patria', 'scientia', 'virtus', 'trilogy'],
    answer: () => `Our motto, ${university.motto}, means ${university.trilogy.map((t) => t.meaning).join(', ')}.` },
  { keys: ['mission', 'vision', 'values'],
    answer: () => `Vision: ${university.vision}\nCore values: ${university.coreValues.join(', ')}.`, link: '#ideals' },
  { keys: ['accredit', 'level iv', 'pacucoa'],
    answer: () => `UM is accredited ${university.accreditation.join(' and ')}.`, link: '#ideals' },
  { keys: ['thank', 'salamat', 'thanks'],
    answer: () => 'You’re welcome. Patria, Scientia et Virtus.' },
  // Greetings last and whole-word only, so "hi" doesn't match "high school".
  { keys: ['hi', 'hello', 'hey', 'kumusta', 'good morning', 'good afternoon'], whole: true,
    answer: () => 'Hi! I’m the UM campus assistant. Ask me about admissions, requirements, tuition, scholarships, programs, events or how to reach us.' },
]

export const suggestions = ['How do I apply?', 'Requirements', 'Tuition & scholarships', 'Programs', 'Where are you?', 'Next event']

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Keys match at a word start ("scholar" finds "scholarships"); `whole` keys must match a full word.
function matches(q, key, whole) {
  return new RegExp(`\\b${escapeRe(key)}${whole ? '\\b' : ''}`).test(q)
}

export function reply(text) {
  const q = text.toLowerCase()
  if (/\b(registrar|transcript|records)\b/.test(q)) return {text:'Visit the Registrar on the ground floor of the Annex Building.',link:'#directory/0'}
  const hit = intents.find((i) => i.keys.some((k) => matches(q, k, i.whole)))
  if (hit) return { text: hit.answer(q), link: hit.link }
  return {
    text: `Sorry, I don’t know that one yet. Try one of the suggestions below, or reach a person at ${contact.phones[0]} or ${contact.email}.`, link: "#directory",
  }
}
