const fs = require('fs');

// Read the data file
let data = fs.readFileSync('src/lib/data.ts', 'utf8');

// Fix first women's collection (starting after men's collection ends at 41)
// Change remaining IDs 24-41 to 45-62
const womenIds1 = [
  ['24', '45'], ['25', '46'], ['26', '47'], ['27', '48'], ['28', '49'], ['29', '50'],
  ['30', '51'], ['31', '52'], ['32', '53'], ['33', '54'], ['34', '55'], ['35', '56'],
  ['36', '57'], ['37', '58'], ['38', '59'], ['39', '60'], ['40', '61'], ['41', '62']
];

// Process first women's section (lines around 343-680)
womenIds1.forEach(([oldId, newId]) => {
  // Find the first occurrence in women's section and replace it
  const regex = new RegExp(`(// Women's Collection[\\s\\S]*?)id: '${oldId}',`, '');
  const match = data.match(regex);
  if (match) {
    data = data.replace(regex, `$1id: '${newId}',`);
  }
});

// Fix second women's collection (starting at line 987)
// Change IDs 21-40 to 63-82
const womenIds2 = [
  ['21', '63'], ['22', '64'], ['23', '65'], ['24', '66'], ['25', '67'], ['26', '68'],
  ['27', '69'], ['28', '70'], ['29', '71'], ['30', '72'], ['31', '73'], ['32', '74'],
  ['33', '75'], ['34', '76'], ['35', '77'], ['36', '78'], ['37', '79'], ['38', '80'],
  ['39', '81'], ['40', '82']
];

// Process second women's section (lines around 987-1307)
womenIds2.forEach(([oldId, newId]) => {
  // Find the occurrence in second women's section
  const regex = new RegExp(`(// Women's Sneakers \\(20 items\\)[\\s\\S]*?)id: '${oldId}',`, '');
  const match = data.match(regex);
  if (match) {
    data = data.replace(regex, `$1id: '${newId}',`);
  }
});

// Fix unisex collection (starting at line 1309)
// Change IDs 41-60 to 83-102
const unisexIds = [
  ['41', '83'], ['42', '84'], ['43', '85'], ['44', '86'], ['45', '87'], ['46', '88'],
  ['47', '89'], ['48', '90'], ['49', '91'], ['50', '92'], ['51', '93'], ['52', '94'],
  ['53', '95'], ['54', '96'], ['55', '97'], ['56', '98'], ['57', '99'], ['58', '100'],
  ['59', '101'], ['60', '102']
];

// Process unisex section (lines from 1309 onwards)
unisexIds.forEach(([oldId, newId]) => {
  // Find the occurrence in unisex section
  const regex = new RegExp(`(// Unisex Sneakers \\(20 items\\)[\\s\\S]*?)id: '${oldId}',`, '');
  const match = data.match(regex);
  if (match) {
    data = data.replace(regex, `$1id: '${newId}',`);
  }
});

// Write the fixed data back
fs.writeFileSync('src/lib/data.ts', data);
console.log('Fixed all duplicate IDs!');
