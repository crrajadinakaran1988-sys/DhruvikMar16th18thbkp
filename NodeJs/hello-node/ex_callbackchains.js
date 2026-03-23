//callback chains problem example, fs.readFile with nested callbacks

const fs = require('fs');

fs.readFile('input.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading file:', err.message);
        return;
    }
    console.log('File contents:', data);

    fs.writeFile('output.txt', data.toUpperCase(), (err) => {
        if (err) {
            console.error('Error writing file:', err.message);
            return;
        }
        console.log('File written successfully.');

        fs.readFile('output.txt', 'utf8', (err, outputData) => {
            if (err) {
                console.error('Error reading output file:', err.message);
                return;
            }
            console.log('Output file contents:', outputData);
        });
    });
});

console.log("This will run before any of the file operations complete.");
