//Handle error using EventEmitter example

const EventEmitter = require('events');

function createTimer() {
    const timer = new EventEmitter();

    setTimeout(() => {
        timer.emit('tick');
    }, 5000);

    return timer;   
}

const myTimer = createTimer();

myTimer.on('tick', () => {
    console.log("Timer ticked!");
});

myTimer.on('error', (error) => {
    console.error('Error in timer:', error.message);
});

// Simulate an error in the timer after 3 seconds
setTimeout(() => {
    myTimer.emit('error', new Error("Something went wrong with the timer!"));
}, 3000);

console.log("This will run before the timer ticks or encounters an error.");