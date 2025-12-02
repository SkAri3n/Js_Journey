// This file demonstrates the use of if-else statements for conditional logic.

let age = 16;

function checkVotingEligibility(age) {
    if (age >= 18) {
        console.log("can vote");
    } else {
        console.log("you cannot vote");
    }
}

checkVotingEligibility(age);

let mode = "light";
function setColorBasedOnMode(mode) {
    let color;
    if (mode === "dark") {
        color = "black";
    } else {
        color = "white";
    }
    console.log(color);
}

setColorBasedOnMode(mode);

let modeCheck = "pink";
function determineColor(mode) {
    let color;
    if (mode === "dark") {
        color = "black";
    } else if (mode === "blue") {
        color = "blue";
    } else if (mode === "pink") {
        color = "pink";
    } else {
        color = "white";
    }
    console.log(color);
}

determineColor(modeCheck);