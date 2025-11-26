const fs = require('fs');

fs.mkdir('./MyFolder',(error )=>{
    if(error) {
        return console.error("Error creating folder: "+error);
    }
    console.log("Folder created successfully");
}); 