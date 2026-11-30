// check-i18n.js — Ensures fr.json and en.json have identical keys
import fs from 'node:fs'
import path from 'node:path'

const fr = JSON.parse(fs.readFileSync(path.resolve('src/content/fr.json'), 'utf8'))
const en = JSON.parse(fs.readFileSync(path.resolve('src/content/en.json'), 'utf8'))

function collectKeys(obj, prefix = '') {
  if (Array.isArray(obj)) {
    return obj.flatMap((item, i) => collectKeys(item, `${prefix}[${i}]`))
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectKeys(v, prefix ? `${prefix}.${k}` : k)
    )
  }
  return [prefix]
}

const frKeys = new Set(collectKeys(fr))
const enKeys = new Set(collectKeys(en))

const missingInEn = [...frKeys].filter((k) => !enKeys.has(k))
const missingInFr = [...enKeys].filter((k) => !frKeys.has(k))

if (missingInEn.length || missingInFr.length) {
  console.error('Missing in en.json:', missingInEn)
  console.error('Missing in fr.json:', missingInFr)
  process.exit(1)
}

console.log(`OK: ${frKeys.size} keys match between fr.json and en.json.`)
