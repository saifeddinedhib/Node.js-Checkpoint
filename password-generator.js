// n this task, you will:

// Create a file named "password-generator"  
// (use npm install generate-password : (https://www.npmjs.com/package/generate-password)

// Create a function that generates random passwords and console.log() that password./


const generatePassword = require('generate-password')
const password = generatePassword.generate({
    length:10,
    numbers:true
});
console.log("Generated password :",password)