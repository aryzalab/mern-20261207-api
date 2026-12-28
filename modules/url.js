const codeitUrl =
  "https://codeit.com.np/web-development/mern-stack-with-agentic-ai-engineering?q=ai";

const urlObject = new URL(codeitUrl);
console.log(urlObject);

console.log(urlObject.host);
console.log(urlObject.pathname);

const params = new URLSearchParams(urlObject.search);

params.set("duration", "3months");

console.log(params);
