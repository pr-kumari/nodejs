const EventEmitter = require('events');
const myEmmitter = new EventEmitter();

const sayHello = () => {
    console.log("Hello! Welcome to Event Driven Programming in Node.js");
};

const sayHi = () => {
    console.log("Hi there! This is another event handler.");
}

const greetNewYear = () => {
    console.log("Happy New Year! Wishing you a prosperous year ahead.");
}

const greetBirthday = ( name, age) => {
    console.log(`Happy Birthday, ${name}! You are now ${age} years old. Wishing you a wonderful year ahead.`);
}

myEmmitter.on('userJoined', sayHello);
myEmmitter.on('userJoined', sayHi);
myEmmitter.on('newYear', greetNewYear);
myEmmitter.on('birthdayEvent', greetBirthday);

// Emitting 'userJoined' event
myEmmitter.emit('userJoined');

// Emitting 'newYear' event
myEmmitter.emit('newYear');

// Emitting 'birthday' event with parameters
myEmmitter.emit('birthdayEvent', "Alice", 30);

