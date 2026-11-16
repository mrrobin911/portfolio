const fs = require('fs');
const path = require('path');

// 1. Process index.html
let html = fs.readFileSync('index.html', 'utf8');

// Replace tailwind config
html = html.replace(
  `          colors: {
            accent: '#0284c7',
            'accent-sky': '#38bdf8',
            'accent-amber': '#f59e0b',
            'accent-rose': '#f43f5e',
            'accent-sky': '#38bdf8',
            muted: '#64748b'
          },`,
  `          colors: {
            accent: '#1d4ed8',
            'accent-blue': '#2563eb',
            'accent-navy': '#1d4ed8',
            'accent-amber': '#f59e0b',
            'accent-rose': '#f43f5e',
            muted: '#64748b'
          },`
);

// Map of replacements for index.html
const replacements = [
  ['selection:bg-sky-500/20 selection:text-sky-800 dark:selection:text-sky-200', 'selection:bg-blue-600/20 selection:text-blue-900 dark:selection:text-blue-200'],
  ['border-sky-500/40', 'border-blue-600/40'],
  ['shadow-sky-500/20', 'shadow-blue-600/25'],
  ['shadow-sky-500/30', 'shadow-blue-600/30'],
  ['border-sky-500/30', 'border-blue-600/30'],
  ['border-sky-500/20', 'border-blue-600/20'],
  ['border-sky-400', 'border-blue-500'],
  ['hover:border-sky-400/40', 'hover:border-blue-500/40'],
  ['hover:border-sky-400', 'hover:border-blue-500'],
  ['text-sky-700', 'text-blue-700'],
  ['text-sky-600/30', 'text-blue-600/30'],
  ['text-sky-600', 'text-blue-600'],
  ['text-sky-500', 'text-blue-600'],
  ['text-sky-400', 'text-blue-400'],
  ['text-sky-300', 'text-blue-300'],
  ['dark:text-sky-400/30', 'dark:text-blue-400/30'],
  ['dark:text-sky-400', 'dark:text-blue-400'],
  ['dark:text-sky-300', 'dark:text-blue-300'],
  ['bg-sky-600', 'bg-blue-700'],
  ['bg-sky-500/10', 'bg-blue-600/10'],
  ['bg-sky-500/20', 'bg-blue-600/20'],
  ['bg-sky-500', 'bg-blue-600'],
  ['bg-sky-400', 'bg-blue-600'],
  ['group-hover:text-sky-500', 'group-hover:text-blue-600'],
  ['group-hover:text-sky-600', 'group-hover:text-blue-600'],
  ['dark:group-hover:text-sky-400', 'dark:group-hover:text-blue-400'],
  ['dark:group-hover:text-sky-300', 'dark:group-hover:text-blue-300'],
  ['hover:bg-sky-400', 'hover:bg-blue-500'],
  ['hover:bg-sky-500/20', 'hover:bg-blue-600/20'],
  ['hover:text-sky-600', 'hover:text-blue-600'],
  ['hover:text-sky-400', 'hover:text-blue-400'],
  ['hover:text-sky-300', 'hover:text-blue-300'],
  ['focus:border-sky-500', 'focus:border-blue-600'],
  ['focus:ring-sky-500/20', 'focus:ring-blue-600/20'],
  ['focus:border-sky-400', 'focus:border-blue-600'],
  ['accent-sky', 'accent-blue']
];

for (const [from, to] of replacements) {
  html = html.split(from).join(to);
}

fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html updated successfully.');

// 2. Process assets/js/main.js
let js = fs.readFileSync('assets/js/main.js', 'utf8');
const jsReplacements = [
  ['border-sky-400', 'border-blue-500'],
  ['text-sky-400', 'text-blue-400'],
  ['border-sky-500/30', 'border-blue-600/30'],
  ['border-sky-500/20', 'border-blue-600/20'],
  ['text-sky-600', 'text-blue-600'],
  ['dark:text-sky-400', 'dark:text-blue-400'],
  ['group-hover:text-sky-600', 'group-hover:text-blue-600'],
  ['dark:group-hover:text-sky-400', 'dark:group-hover:text-blue-400'],
  ['bg-sky-500/10', 'bg-blue-600/10'],
  ['hover:bg-sky-500/20', 'hover:bg-blue-600/20'],
  ['hover:text-sky-400', 'hover:text-blue-400'],
  ['bg-sky-500', 'bg-blue-600']
];

for (const [from, to] of jsReplacements) {
  js = js.split(from).join(to);
}

fs.writeFileSync('assets/js/main.js', js, 'utf8');
console.log('assets/js/main.js updated successfully.');

// 3. Process assets/js/data.js
let dataJs = fs.readFileSync('assets/js/data.js', 'utf8');
dataJs = dataJs.split('accent: "sky"').join('accent: "blue"');
fs.writeFileSync('assets/js/data.js', dataJs, 'utf8');
console.log('assets/js/data.js updated successfully.');

// 4. Process resume.html
let resume = fs.readFileSync('resume.html', 'utf8');
resume = resume.split('text-sky-400').join('text-blue-400');
resume = resume.split('text-sky-300').join('text-blue-300');
resume = resume.split('hover:text-sky-300').join('hover:text-blue-300');
resume = resume.split('sky').join('blue');
fs.writeFileSync('resume.html', resume, 'utf8');
console.log('resume.html updated successfully.');

