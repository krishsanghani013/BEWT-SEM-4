// 4. Check whether the given paths are absolute or relative.

const path = require("path");

const inputPath1 = "c://users/arjun";
const inputPath2 = "/users/arjun";
const inputPath3 = "users/arjun";

console.log(inputPath1, ":", path.isAbsolute(inputPath1) ? "Absolute" : "Relative");
console.log(inputPath2, ":", path.isAbsolute(inputPath2) ? "Absolute" : "Relative");
console.log(inputPath3, ":", path.isAbsolute(inputPath3) ? "Absolute" : "Relative");
