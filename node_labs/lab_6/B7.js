// 7. Write a program to list all files in a folder called documents/ using fs.readdir()
// and print the file names one by one.
const fs = require("fs");
fs.readdir("my-data/", (err, files) => {
  if (err) {
    console.log("Error:", err);
  } else {
    files.forEach((file) => {
      console.log(file);
    });
  }
});
