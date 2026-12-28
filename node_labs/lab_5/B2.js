// 2. Write a program that uses child_process.spawn() to run the command to print
// files and folders of current directory.
const { spawn } = require("child_process");

const command = spawn("cmd.exe", ["/c", "dir"]);

command.stdout.on("data", (data) => {
  console.log(data.toString());
});

command.stderr.on("data", (data) => {
  console.log("Error:", data.toString());
});
