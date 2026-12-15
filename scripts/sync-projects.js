// sync-projects.js — Parses projects.md verbatim into src/content/fr.json (projects.items)
import fs from 'node:fs'
import path from 'node:path'

const mdPath = path.resolve('projects.md')
const frPath = path.resolve('src/content/fr.json')

const md = fs.readFileSync(mdPath, 'utf8')
const fr = JSON.parse(fs.readFileSync(frPath, 'utf8'))

const stamps = ['timbre', 'timbre2', 'timbre3', 'timbre4', 'timbre5', 'timbre6']
const blocks = md.split(/^## projet:\s*/m).slice(1)

function parseList(text) {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.startsWith('- '))
    .map((l) => l.slice(2).trim())
}

function parseDefis(text) {
  const trimmed = text.trim()
  if (!trimmed || trimmed === '[]') return []
  const items = []
  let current = null
  for (const rawLine of trimmed.split('\n')) {
    const line = rawLine.trim()
    if (line.startsWith('- probleme:')) {
      if (current) items.push(current)
      current = { probleme: line.replace('- probleme:', '').trim(), solution: '' }
    } else if (line.startsWith('solution:') && current) {
      current.solution = line.replace('solution:', '').trim()
    }
  }
  if (current) items.push(current)
  return items
}

function parseTraces(text) {
  const trimmed = text.trim()
  if (!trimmed || trimmed === '[]') return []
  const items = []
  let current = null
  for (const rawLine of trimmed.split('\n')) {
    const line = rawLine.trim()
    if (line.startsWith('- src:')) {
      if (current) items.push(current)
      const val = line.replace('- src:', '').trim().replace(/^"|"$/g, '')
      current = { src: val, alt: '' }
    } else if (line.startsWith('alt:') && current) {
      current.alt = line.replace('alt:', '').trim()
    }
  }
  if (current) items.push(current)
  return items
}

const parsedProjects = blocks.map((block, idx) => {
  const lines = block.split('\n')
  const slug = lines[0].trim()

  const meta = {}
  for (const line of lines) {
    const m = line.match(/^- ([a-zA-Z]+):\s*(.*)$/)
    if (m) {
      meta[m[1]] = m[2].trim().replace(/^"|"$/g, '')
    }
  }

  const sections = {}
  const secParts = block.split(/^### /m).slice(1)
  for (const part of secParts) {
    const firstNl = part.indexOf('\n')
    const key = (firstNl === -1 ? part : part.slice(0, firstNl)).trim()
    const body = (firstNl === -1 ? '' : part.slice(firstNl + 1)).replace(/\n---\s*$/, '').trim()
    sections[key] = body
  }

  const parseJsonArr = (val) => {
    try { return JSON.parse(val || '[]') } catch { return [] }
  }

  const dates = [meta.dateDebut, meta.dateFin].filter(Boolean).join(' – ') || meta.annee || ''

  return {
    id: slug,
    numId: Number(meta.id) || idx + 1,
    groupe: meta.groupe || '',
    statut: meta.statut || '',
    annee: meta.annee || '',
    title: meta.titre || slug,
    shortTitle: meta.titreCourt || meta.titre || slug,
    image: meta.image || '',
    dates,
    lien: meta.lien || '',
    // `- carrousel: oui` in projects.md: shown in the carousel (the others are in "see all")
    featured: meta.carrousel === 'oui',
    competences: parseJsonArr(meta.competences),
    tech: parseJsonArr(meta.technologies),
    summary: sections.description || '',
    // Optional `- timbre: timbreN` in projects.md; otherwise the stamps rotate.
    stamp: meta.timbre || stamps[idx % stamps.length],
    details: {
      resume: sections.resume || '',
      contexte: sections.contexte || '',
      objectifs: sections.objectifs === '[]' ? [] : parseList(sections.objectifs || ''),
      fonctionnalites: sections.fonctionnalites === '[]' ? [] : parseList(sections.fonctionnalites || ''),
      defis: parseDefis(sections.defis || ''),
      role: sections.role || '',
      evolutions: sections.evolutions || '',
      traces: parseTraces(sections.traces || '')
    }
  }
})

fr.projects.items = parsedProjects
fs.writeFileSync(frPath, JSON.stringify(fr, null, 2) + '\n', 'utf8')
console.log(`Synced ${parsedProjects.length} projects verbatim from projects.md into fr.json`)
