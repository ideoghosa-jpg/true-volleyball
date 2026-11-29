
const fs = require('fs');
const path = require('path');

const source = path.join(__dirname, '..', 'node_modules', 'three', 'build', 'three.min.js');
const target = path.join(__dirname, '..', 'www', 'three.min.js');

if (!fs.existsSync(source)) {
  console.error('Three.js is missing. Run npm install first.');
  process.exit(1);
}

fs.copyFileSync(source, target);
console.log('Bundled Three.js locally for offline-capable app startup.');
