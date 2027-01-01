// 2. Use fs.readFileSync() to read info.txt and print the content, Compare execution
// with the asynchronous version.
const fs = require('fs');

try {
  const data = fs.readFileSync('data.txt', 'utf-8');
  console.log('File content:', data);
} catch (err) {
  console.error('Error :', err);
}
