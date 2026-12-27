import fs from "fs";
import addition, { square } from "./utils.js";
import { format } from "date-fns";

console.log("Hello world");

const name = "Ram";

console.log(name);

// read file
fs.readFile("note.txt", "utf-8", (error, data) => {
  if (error) {
    return console.log(error);
  }

  console.log(data);
});

console.log(square(9));
console.log(addition(9, 10));

console.log(format("2026/12/27", "MMMM dd, yyyy"));

console.log("End of code");
