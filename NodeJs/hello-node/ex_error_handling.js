let data;

try {
    data = JSON.parse('invalid json');
} catch (error) {
    console.error('Error parsing JSON:', error.message);
}

console.log("END OF FILE");


setTimeout(() => {
    try {
        throw new Error("Something went wrong in the timeout!");
    } catch (error) {
        console.error('Error in timeout:', error.message);
    }
}, 1000);

console.log("This will run before the timeout error is caught.");