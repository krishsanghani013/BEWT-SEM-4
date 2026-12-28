// 1. Print directory name, file name, file extension, and full path of this file.

const path = require("path");

const fullPath = __filename;
const directoryName = path.dirname(fullPath);
const fileName = path.basename(fullPath);
const fileExtension = path.extname(fullPath);

console.log("Directory name:", directoryName);
console.log("File name:", fileName);
console.log("File extension:", fileExtension);
console.log("Full path:", fullPath);
