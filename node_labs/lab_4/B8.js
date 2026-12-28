// 8. Print details about the currently logged-in user.

const os = require("os");

const userInfo = os.userInfo();

console.log("Username:", userInfo.username);
console.log("User ID:", userInfo.uid);
console.log("Group ID:", userInfo.gid);
console.log("Home directory:", userInfo.homedir);
console.log("Shell:", userInfo.shell);
