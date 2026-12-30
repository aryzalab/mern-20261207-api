import path from "node:path";
import url from "node:url";

const filePath = "folder1/folder2/folder3/products.json";

console.log(path.basename(filePath)); // file name
console.log(path.extname(filePath)); // extension name
console.log(path.dirname(filePath)); // folder name

const __filename = url.fileURLToPath(import.meta.url);

console.log(__filename);

const __dirname = path.dirname(__filename);

console.log(__dirname);
