// import { error } from "console";
import fs, { readFile } from "fs";
const filePath = "./ex1/hello.txt";
// Write to a file (synchronously)
fs.writeFile(filePath, "Hello, Node.js beginner!", (err) => {
  if (err) throw err;
});

// Read the file (synchronously)
const content = fs.readFile(filePath, "utf8" , (err , data) => {
  if (err) throw err;
  console.log(data);
});