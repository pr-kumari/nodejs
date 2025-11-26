//without using callback function
//callback - asynchronous -multiple  function can be executed parallely 

//Blocking code

var fs = require('fs');
var data = fs.readFileSync('input.txt');
console.log(data.toString());
console.log("Program Ended");


 
//In blocking code , readFileSync blocks the execution of next lines until it is completed. Hence "Program Ended" is printed only after readFileSync is completed.
//Blocking code is generally not preferred in Node.js as it can lead to performance issues, especially in a server environment where multiple requests need to be handled concurrently.
