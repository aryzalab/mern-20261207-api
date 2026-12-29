import fs from "node:fs/promises";

async function fetchData() {
  try {
    const users = await fs.readFile("data/users.txt", "utf-8");
    const posts = await fs.readFile("data/posts.txt", "utf-8");

    console.log(users);
    console.log(posts);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("Finally async-await complete");
  }
}

// fetchData();

const fetchPosts = async () => {
  console.log("Loading...");

  try {
    const posts = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
    ).then((response) => response.json());

    const postTitles = posts.map(
      (post, index) => `${index + 1}. ${post.title}`,
    );

    console.log(postTitles);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("posts loaded.");
  }
};

fetchPosts();
