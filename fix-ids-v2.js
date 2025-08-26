const fs = require('fs');

// Read the data file
let data = fs.readFileSync('src/lib/data.ts', 'utf8');

// Extract the array content
const startMarker = 'export const sneakers: Sneaker[] = [';
const endMarker = '];';

const startIndex = data.indexOf(startMarker);
const endIndex = data.lastIndexOf(endMarker);

if (startIndex === -1 || endIndex === -1) {
  console.error('Could not find sneakers array boundaries');
  process.exit(1);
}

const beforeArray = data.substring(0, startIndex + startMarker.length);
const afterArray = data.substring(endIndex);
const arrayContent = data.substring(startIndex + startMarker.length, endIndex);

// Split into individual sneaker objects
const sneakerObjects = [];
let currentObject = '';
let braceCount = 0;
let inString = false;
let escapeNext = false;

for (let i = 0; i < arrayContent.length; i++) {
  const char = arrayContent[i];
  
  if (escapeNext) {
    escapeNext = false;
    currentObject += char;
    continue;
  }
  
  if (char === '\\') {
    escapeNext = true;
    currentObject += char;
    continue;
  }
  
  if (char === '"' || char === "'" || char === '`') {
    inString = !inString;
  }
  
  if (!inString) {
    if (char === '{') {
      braceCount++;
    } else if (char === '}') {
      braceCount--;
    }
  }
  
  currentObject += char;
  
  if (!inString && braceCount === 0 && char === '}') {
    // End of a sneaker object
    const trimmed = currentObject.trim();
    if (trimmed.startsWith('{') && trimmed.endsWith('}')) {
      sneakerObjects.push(trimmed);
    }
    currentObject = '';
  }
}

console.log(`Found ${sneakerObjects.length} sneaker objects`);

// Assign new sequential IDs
const updatedSneakers = sneakerObjects.map((sneaker, index) => {
  const newId = (index + 1).toString();
  return sneaker.replace(/id:\s*'[^']*'/, `id: '${newId}'`);
});

// Reconstruct the file
const newArrayContent = '\n  ' + updatedSneakers.join(',\n  ') + '\n';
const newData = beforeArray + newArrayContent + afterArray;

// Write the fixed data back
fs.writeFileSync('src/lib/data.ts', newData);
console.log(`Successfully assigned unique IDs 1-${updatedSneakers.length} to all sneakers!`);
