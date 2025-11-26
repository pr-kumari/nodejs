//non blocking code - Callback function is used
//callback - asynchronous -multiple  function can be executed parallely

var fs = require('fs');

console.log("File reading started");

fs.readFile('input.txt', function(err, data){
    if (err) return console.error(err);
    console.log(data.toString());
});

console.log("Program Ended");

//in non blocking code , readFile function is executed in background and program continues to execute next lines
//while readFile is being executed . Once readFile is completed the callback function is called with data or error.