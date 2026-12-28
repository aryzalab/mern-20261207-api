/**
 * fs: file system module of node.js
 * used for file operations
 * create, update, read, delete files & folders
 * Synchronous: Blocking operation
 * Asynchronous: Non-blocking operation
 */

import fs from "fs";

// Read file

// 1. sync (synchronous)

// const students = fs.readFileSync("data/students.txt", "utf-8");
// console.log(students);

// const studentList = fs.readFileSync("data/students.json", "utf-8");
// console.log(studentList);

// const image = fs.readFileSync("data/www.png", "base64");
// console.log(image);

// 2. async - non blocking
fs.readFile("data/students.txt", "utf-8", (error, data) => {
  if (error) {
    console.log(error);
  } else {
    console.log(data);
  }
});

console.log("Hello world");

// write file

// fs.writeFileSync("data/products.txt", "Iphone 18, Ipad pro, Mac mini, ");

// fs.writeFile(
//   "data/products.json",
//   JSON.stringify({ name: "Iphone", category: "Smartphone", brand: "Apple" }),
//   () => {},
// );

// append file

fs.appendFileSync(
  "data/products.txt",
  "Iphone 17 pro max, Ipad M4 pro, MacBook Air",
);

// remove file

// fs.rmSync("data/ipad.jpeg");
// fs.rm("data/products.json")

// Create folder
fs.mkdirSync("data/images");
