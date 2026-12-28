// 7. Print total memory and free memory in GB.

const os = require("os");

const totalMemory = os.totalmem() / (1024 * 1024 * 1024);
const freeMemory = os.freemem() / (1024 * 1024 * 1024);

console.log("Total memory:", totalMemory.toFixed(2), "GB");
console.log("Free memory:", freeMemory.toFixed(2), "GB");
