//Single callback example fs.readFile

const fs = require('fs');

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err.message);
        return;
    }
    console.log('File contents:', data);
});

console.log("This will run before the file read operation completes.");