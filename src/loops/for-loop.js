// for-loop.js
function printApnaCollege() {
    for (let count = 1; count <= 5; count++) {
        console.log("apna college");
    }
}

function calculateSum() {
    let sum = 0;
    for (let i = 1; i <= 5; i++) {
        sum += i;
    }
    console.log("sum =", sum);
    console.log("loop has ended");
}

function printNumbers() {
    for (let i = 1; i <= 5; i++) {
        console.log("i =", i);
    }
}

export { printApnaCollege, calculateSum, printNumbers };