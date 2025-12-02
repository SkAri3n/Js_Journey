// This file demonstrates the use of ternary operators and switch statements for conditional logic.

// Ternary operator example
function checkVotingEligibility(age) {
    return age >= 18 ? "Eligible to vote" : "Not eligible to vote";
}

// Switch statement example
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";
        case 7:
            return "Sunday";
        default:
            return "Invalid day number";
    }
}

// Exporting the functions
export { checkVotingEligibility, getDayName };