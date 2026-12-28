// 10. Print CPU and network interface details.

const os = require("os");

const cpus = os.cpus();
console.log("Number of CPU cores:", cpus.length);

console.log("CPU models:");
cpus.forEach((cpu, index) => {
    console.log((index + 1) + ".", cpu.model);
});

console.log("Network interface details:");
const networkInterfaces = os.networkInterfaces();

for (const name in networkInterfaces) {
    console.log(name + ":");
    networkInterfaces[name].forEach((details) => {
        console.log("  Address:", details.address);
        console.log("  Family:", details.family);
        console.log("  MAC:", details.mac);
        console.log("  Internal:", details.internal);
    });
}
