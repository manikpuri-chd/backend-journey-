const fs = require("fs");

fs.writeFileSync("text.txt","Hello World");
const result = fs.readFileSync("text.txt","utf-8");
console.log(result);

fs.appendFileSync("text.txt"," This is a new line 100");

