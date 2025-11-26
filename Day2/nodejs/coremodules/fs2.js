const fs = require('fs');

const data = 'Hi! this is newFile data';

fs.writeFile('./MyFolder/newFile.txt', data, (error) => {
    if (error) {
        return console.error("Error writing file: " + error);
    }
    console.log("File written successfully");
});

/* 
readdir - read a directory
rename - rename the file
unlink - delete a file
*/

// fs.readdir('./MyFolder', (error, files) => {
//     if (error) {
//         return console.error("Error reading directory: " + error);
//     }

//     console.log("Files in directory:", files);
// }); 

// fs.rename('./MyFolder/newFile.txt', './MyFolder/renamedFile.txt', (error) => {
//     if (error) {
//         return console.error("Error renaming file: " + error);
//     }
//     console.log("File renamed successfully");
// });

// fs.unlink('./MyFolder/renamedFile.txt', (error) => {
//     if (error) {
//         return console.error("Error deleting file: " + error);
//     }
//     console.log("File deleted successfully");
// });