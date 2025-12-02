function countVowels(str) {
    let count = 0;
    for (const char of str) {
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u") {
            count++;
        }
    }
    return count;
}

function squareNumbers(nums) {
    return nums.map(num => num * num);
}

function filterToppers(marks) {
    return marks.filter(val => val > 90);
}