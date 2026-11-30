import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const get = file => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const exists = file => existsSync(new URL(`../${file}`, import.meta.url));
const routes = ['src/pages/index.astro', 'src/pages/about.astro', 'src/pages/projects.astro', 'src/pages/reports/index.astro', 'src/pages/certifications/index.astro', 'src/pages/contact.astro', 'src/pages/blog/index.astro', 'src/pages/academy.astro', 'src/pages/cyberlab/index.astro', 'src/pages/projects/[slug].astro'];
for (const route of routes) assert(exists(route), `Missing route: ${route}`);
const assets = ['public/cyberlab/topology.html', 'public/images/about-reflection.jpg', 'public/images/extra-dark.jpg', 'public/images/hero-escalator.jpg', 'public/images/hacker-photoshoot-00.jpg', 'public/reports/apt34-report.pdf', 'public/reports/report-anz.pdf', 'public/reports/pitch.pdf', 'public/reports/presentation3.pdf', 'public/reports/presentation4.pdf'];
for (const asset of assets) assert(exists(asset), `Missing preserved asset: ${asset}`);
const data = get('src/data/site.ts');
for (const destination of ['/cyberlab/', '/training/', '/projects/proxmox-cluster-security-lab/', 'GabrielReisSantos/gabrielsmind_enterprise_defense', 'GabrielReisSantos/MyhomeSOClab', '/reports/apt34-report.pdf', '/reports/report-anz.pdf', '/reports/pitch.pdf', '/reports/presentation3.pdf', '/reports/presentation4.pdf']) {
  assert(data.includes(destination), `Missing project or document destination: ${destination}`);
}
for (const credential of ['CCNA', 'CompTIA Security+', 'Security Operations Professional', 'Security Operations Analyst Associate', 'SC-200', 'Fortinet Certified Associate', 'Penetration Testing, Threat Hunting, and Cryptography', 'IBM', 'Dante', 'Zephyr', 'OSCP', 'GIAC GRID', 'dd60fec9-86c5-4de2-b068-2cffd888d92a', 'ec43a042-4822-4e93-82c6-6c4ec3919f97', 'dc3f0610-689b-4715-b0bf-4469ce63ef29', '019cbeff-c958-7184-b047-f0d25cc9dec8']) {
  assert(data.includes(credential), `Missing credential or achievement: ${credential}`);
}
assert(get('src/pages/cyberlab/index.astro').includes('/cyberlab/topology.html'), 'Missing topology destination');
assert(get('src/pages/academy.astro').includes('href="/training/"'), 'Missing direct Academy launch');
console.log('PASS: portfolio routes, assets, document links, projects, credentials, and achievements preserved');
