//import "os";
const os = require('os');
console.log("Operating System: " + os.type());
console.log("Platform: " + os.platform());
console.log("Architecture: " + os.arch());  
console.log("CPU Cores: " + os.cpus().length);
console.log("Total Memory: " + os.totalmem() / (1024 * 1024 * 1024) + " GB");
console.log("Free Memory: " + os.freemem() / (1024 * 1024 * 1024) + " GB"); 
console.log("Home Directory: " + os.homedir());
console.log("network interfaces: " + JSON.stringify(os.networkInterfaces(), null, 2));

//file system
const fs = require('fs');
const path = require('path');
fs.readFile('./res/names.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err);
        return;
    }
    console.log('File content:', data);
});
fs.writeFile('./res/output.txt', 'Hello, this is a test file.', (err) => {
    if (err) {
        console.error('Error writing file:', err);
        return;
    }  console.log('File written successfully!');
});
fs.appendFile('./res/output.txt', '\nThis line is appended.', (err) => {
    if (err) {
        console.error('Error appending file:', err);
        return;
    }
    console.log('File appended successfully!');
}); 

