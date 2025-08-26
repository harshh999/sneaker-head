const fs = require('fs');

// Read the data file
let data = fs.readFileSync('src/lib/data.ts', 'utf8');

// Define broken image URLs and their replacements
const imageReplacements = {
  'photo-1544966503-7cc5ac882d5a': 'photo-1511556532299-8f662fc26c06', // Good Nike sneaker
  'photo-1595461536083-a029d2ffd75b': 'photo-1460353581641-37baddab0fa2', // White sneaker
  'photo-1576087084971-07b2da80b0d5': 'photo-1549298916-b41d501d3772', // Colorful sneaker
  'photo-1600054800433-92100426ee93': 'photo-1542291026-7eec264c27ff', // Nike Air Max
  'photo-1544966503-7cc5ac882d5f': 'photo-1606107557808-f06b8a580d37', // Running shoe
  'photo-1461291404881-42ebdc4ea14a': 'photo-1560769629-975ec94e6a86', // Modern sneaker
};

// Replace all broken image URLs
Object.keys(imageReplacements).forEach(brokenId => {
  const workingId = imageReplacements[brokenId];
  const regex = new RegExp(brokenId, 'g');
  data = data.replace(regex, workingId);
});

// Write the fixed data back
fs.writeFileSync('src/lib/data.ts', data);
console.log('Fixed all broken image URLs!');
