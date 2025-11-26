const os = require('os');

let currentOS = {
    name: os.type(),
    release: os.release(),
    platform: os.platform(),
    version: os.version(),
    architecture: os.arch(),
    uptime: os.uptime(), //in seconds server uptime
    osUserInfo: os.userInfo(),
    totalMemory: os.totalmem(), //in bytes
    freeMemory: os.freemem() //in bytes
};

console.log(currentOS);     

//The os module provides operating system-related utility methods and properties.}

 const {model, speed, cores} = os.cpus()[0];
 console.log(`CPU Model: ${model}`);
 console.log(`CPU Speed: ${speed} MHz`);
 console.log(`Number of Cores: ${cores}`);  