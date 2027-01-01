// 4. Create a program that appends the text into a file named output.txt.
const fs = require("fs");
fs.appendFile("output.txt", "This is new text to append", "utf8", (err) => {
  if (err) {
    console.log("Error:", err);
  } else {
    console.log("Text appended to output.txt");
  }
});
