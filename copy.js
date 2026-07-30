const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, 'MANU 3D.glb');
const dest = path.join(__dirname, 'public', 'MANU_3D.glb');

try {
  fs.copyFileSync(src, dest);
  console.log('File copied successfully.');
} catch (err) {
  console.error('Error copying file:', err);
}
