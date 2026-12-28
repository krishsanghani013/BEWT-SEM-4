// 6. Print operating system details.

const os = require("os");

console.log("Operating system name:", os.type());
console.log("Release version:", os.release());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
