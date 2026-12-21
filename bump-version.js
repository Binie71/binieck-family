// Erhöht die Versionsnummer, z. B.:  node bump-version.js   (1.2.0 -> 1.2.1)
//                                    node bump-version.js minor   (1.2.0 -> 1.3.0)
const fs = require('fs');
const f = 'public/version.js', sw = 'public/sw.js';
let s = fs.readFileSync(f, 'utf8');
const [maj, min, pat] = s.match(/APP_VERSION = '(\d+)\.(\d+)\.(\d+)'/).slice(1).map(Number);
const v = process.argv[2] === 'minor' ? `${maj}.${min + 1}.0` : process.argv[2] === 'major' ? `${maj + 1}.0.0` : `${maj}.${min}.${pat + 1}`;
const d = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
s = s.replace(/APP_VERSION = '[^']*'/, `APP_VERSION = '${v}'`).replace(/APP_DATE = '[^']*'/, `APP_DATE = '${d}'`);
fs.writeFileSync(f, s);
fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace(/\/\/ Version .*/, `// Version ${v}`));
console.log('Neue Version: ' + v);
