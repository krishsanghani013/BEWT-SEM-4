// 9. Write a program that checks if the file config.json exists in the current directory
// using fs.existsSync() and prints the result.
const fs = require("fs");
if (fs.existsSync("config.json")) {
  console.log("File 'config.json' exists.");
} else {
  console.log("File 'config.json' does not exist.");
}
