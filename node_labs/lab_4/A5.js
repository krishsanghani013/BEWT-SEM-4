// 5. Convert folder, subfolder, and app.js into an absolute path.

const path = require("path");

const finalPath = path.resolve("folder", "subfolder", "app.js");

console.log("Resolved absolute path:", finalPath);
