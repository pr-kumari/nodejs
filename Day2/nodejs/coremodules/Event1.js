/* 
Event driven programming is a programming paradigm in which the flow of the program is determined by events such as user actions (mouse clicks, key presses), sensor outputs, or messages from other programs or threads. In this model, an event loop listens for events and triggers corresponding event handlers or callbacks when those events occur.
deatermine by events such as user actions (mouse clicks, key presses), sensor outputs, or messages from other programs or threads. In this model, an event loop listens for events and triggers corresponding event handlers or callbacks when those events occur.
In Node.js, event-driven programming is a core concept that allows for asynchronous operations, enabling the server to handle multiple requests concurrently without blocking the execution of other code. This is particularly useful for I/O operations, such as reading files, making network requests, or interacting with databases.
*/
const EventEmitter = require('events');
const myEmmitter = new EventEmitter();

// Define an event handler
const onDataReceived = (data) => {
    console.log("Data received: " + data);
};
myEmmitter.on('data', onDataReceived);