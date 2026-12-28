// 9. Print how long the system has been running.

const os = require("os");

const uptimeInSeconds = os.uptime();
const uptimeInHours = uptimeInSeconds / 3600;

console.log("System uptime:", uptimeInSeconds, "seconds");
console.log("System uptime:", uptimeInHours.toFixed(2), "hours");
