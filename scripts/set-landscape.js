
const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');

if (!fs.existsSync(file)) {
  throw new Error('Android project not found. Run npx cap add android first.');
}

let xml = fs.readFileSync(file, 'utf8');
const activity = /(<activity\b[^>]*)(>)/s;

if (!activity.test(xml)) {
  throw new Error('Could not find the main Android activity in AndroidManifest.xml');
}

xml = xml.replace(activity, (all, start, end) => {
  if (/android:screenOrientation=/.test(start)) {
    start = start.replace(/android:screenOrientation="[^"]*"/, 'android:screenOrientation="sensorLandscape"');
  } else {
    start += '\n            android:screenOrientation="sensorLandscape"';
  }
  return start + end;
});

fs.writeFileSync(file, xml);
console.log('Configured the Android app for landscape gameplay.');
