// 1. Write a Node.js program using child_process.exec() to run the shell command to
// check the current version of node.
const { exec } = require("child_process");

exec("node -v", (error, stdout, stderr) => {
  if (error) {
    console.error(`exec error: ${error}`);
  }
  if (stderr) {
    console.error(`stderr: ${stderr}`);
  }

  console.log(`stdout: ${stdout}`);
});
