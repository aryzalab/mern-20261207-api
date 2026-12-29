import fs from "node:fs";

// new Promise((resolve, reject) => {})

async function fetchData() {
  try {
    const data = await new Promise((resolve, reject) => {
      // callback
      fs.readFile("data/users.txt", "utf-8", (error, users) => {
        if (error) {
          reject(error);
        } else {
          // success
          resolve(users);
        }
      });
    });

    const posts = await new Promise((resolve, reject) => {
      // callback
      fs.readFile("data/posts.txt", "utf-8", (error, users) => {
        if (error) {
          reject(error);
        } else {
          // success
          resolve(users);
        }
      });
    });

    console.log(data);
  } catch (error) {
    console.log(error);
  }
}

fetchData();
