//handling error using promises example

const fs = require('fs').promises;

fs.readFile('input.txt', 'utf8')
    .then(data => {
        console.log('File contents:', data);
        return fs.writeFile('output.txt', 'File contents will be printed in UPPERCASE '+data.toUpperCase());
    })
    .then(() => {
        console.log('File written successfully.');
        return fs.readFile('output.txt', 'utf8');
    })
    .then(outputData => {
        console.log('Output file contents:', outputData);
    })
    .catch(err => {
        console.error('Error during file operations:', err.message);
    });

console.log("This will run before any of the file operations complete.");
