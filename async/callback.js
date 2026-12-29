/**
 * Callback: function passed as an argument
 * Higher order function: Function that accepts function as a parameter
 */

import fs from "node:fs";

// callback hell
fs.readFile("data/users.txt", "utf-8", (error, users) => {
  if (error) {
    console.log(error);
  } else {
    // success
    console.log(users);

    fs.readFile("data/posts.txt", "utf-8", (error, posts) => {
      if (error) {
        console.log(error);
      } else {
        console.log(posts);

        fs.readFile("data/student.txt", "utf-8", (error, students) => {});
      }
    });
  }
});
