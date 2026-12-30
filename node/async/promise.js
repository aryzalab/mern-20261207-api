/**
 * Promise is a JS object, used for async operation
 * State: Pending, Fulfilled, Reject
 */

import fs from "node:fs/promises";

fs.readFile("data/users.txt", "utf-8")
  .then((users) => {
    console.log(users);

    return fs.readFile("data/posts.txt", "utf-8");
  })
  .then((posts) => {
    console.log(posts);

    return fs.readFile("data/students.txt", "utf-8");
  })
  .then((students) => {
    console.log(students);
  })
  .catch((error) => {
    console.log(error);
  })
  .finally(() => {
    console.log("Finally promise completed.");
  });
