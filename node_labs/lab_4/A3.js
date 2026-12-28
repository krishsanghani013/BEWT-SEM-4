// 3. Normalize a path and display the clean path.

const path = require("path");

const inputPath = "//folder//subfolder////file.txt";
const normalPath = path.normalize(inputPath);

console.log("Normalised path:", normalPath);
