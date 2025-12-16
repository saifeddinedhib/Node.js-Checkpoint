// 1- In this task, you will:
// Create a file named hello-world.js
// Write a program to print "HELLO WORLD" to the console


console.log("HELLO WORLD")


const http = require("http");

// 2- In this task, you will:

// create a server  
// Write a program that runs on port 3000 and responds with  '<h1>Hello Node!!!!</h1>\n' when someone reaches http://localhost:3000


http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end( '<h1>Hello Node!!!!</h1>\n');
}).listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});


// 3-  In this task, you will:

const fs = require("fs");
fs.writeFileSync('welcome.txt', 'Hello Node')
fs.readFile('welcome.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data.toString());
});