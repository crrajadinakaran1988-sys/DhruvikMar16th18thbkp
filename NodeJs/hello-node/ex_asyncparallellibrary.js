//using async librarry parallel example, timeout with error handling

const async = require('async');
async.parallel([
    (callback) => {
        setTimeout(() => {
            callback(new Error("Error in first task!"));
        }, 1000);
    },
    (callback) => {
        setTimeout(() => {
            callback(null, "Second task completed successfully.");
        }, 1500);
    }

], (err, results) => {
    if (err) {
        console.error('Error in parallel tasks:', err.message);
        return;
    }
    console.log('Parallel tasks results:', results);
});

console.log("This will run before the parallel tasks complete.");

