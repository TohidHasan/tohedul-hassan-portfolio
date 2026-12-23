// Builds the public CV from src/data/profile.ts using Edge or Chrome in headless mode.
// Usage: npm run cv   (set BROWSER_PATH if your browser is installed elsewhere)
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { education, experience, languages, profile, projects, skills, training } from '../src/data/profile.ts'

const browser = [
  process.env.BROWSER_PATH,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p))
if (!browser) throw new Error('No Edge or Chrome found. Set BROWSER_PATH.')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>${profile.name} - CV</title><style>
@page{size:A4;margin:15mm 16mm}body{font:10pt/1.42 Calibri,Arial,sans-serif;color:#14213a;margin:0}
h1{font-size:23pt;line-height:1.1;margin:0}h2{font-size:12.5pt;color:#0a6b5e;border-bottom:1px solid #0a6b5e;margin:13pt 0 6pt;break-after:avoid}
h3{font-size:10.5pt;margin:0;display:flex;justify-content:space-between}p{margin:0 0 3pt}ul{margin:2pt 0 0;padding-left:13pt}
.item{margin-bottom:8pt;break-inside:avoid}.sub{color:#4d5c75}a{color:#0a6b5e;text-decoration:none}</style>
<h1>${profile.name}</h1><p><b>${profile.role}</b>, ${profile.focus.toLowerCase()}</p>
<p>${profile.location} | <a href="mailto:${profile.email}">${profile.email}</a> | <a href="${profile.linkedin}">LinkedIn</a> | <a href="${profile.github}">github.com/TohidHasan</a></p>
<h2>Summary</h2><p>${esc(profile.summary)}</p>
<h2>Skills</h2>${skills.map((s) => `<p><b>${s.group}:</b> ${esc(s.items.join(', '))}</p>`).join('')}
<h2>Experience</h2>${experience.map((j) => `<div class="item"><h3><span>${j.role}, ${j.company}</span><span>${j.dates}</span></h3><div class="sub">${j.place}</div>${list(j.points)}</div>`).join('')}
<h2>Projects</h2>${projects.map((p) => `<div class="item"><b>${p.name}</b> (${esc(p.stack.join(', '))}): ${esc(p.summary)}</div>`).join('')}
<h2>Education and training</h2><p><b>${education.degree}</b>, ${education.school}, ${education.year}</p>
${training.map((t) => `<p>${esc(t.name)}, ${t.by}, ${t.year}</p>`).join('')}
<h2>Languages</h2><p>${languages}</p></html>`

const dir = mkdtempSync(join(tmpdir(), 'cv-'))
try {
  const page = join(dir, 'cv.html')
  const out = resolve('public' + profile.cv)
  writeFileSync(page, html)
  execFileSync(browser, ['--headless', '--disable-gpu', '--no-pdf-header-footer', `--user-data-dir=${join(dir, 'profile')}`, `--print-to-pdf=${out}`, pathToFileURL(page).href], { stdio: 'ignore', timeout: 45000 })
  console.log(`Wrote ${out}`)
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 })
}
