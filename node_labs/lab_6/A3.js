// 3. Create a program that writes the text into a file named output.txt.
const fs = require('fs');

fs.writeFile(
  'output.txt',
  'This is the text that will be written to output.txt',
  'utf8',
  (err) => {
    if (err) {
      console.error('Error writing to the file:', err);
    } else {
      console.log('Text written to output.txt');
    }
  },
);
